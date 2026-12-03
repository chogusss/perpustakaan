<?php
declare(strict_types=1);

function today(): string
{
    return date('Y-m-d');
}

function requestKey(): string
{
    $bytes = random_bytes(16);
    $bytes[6] = chr((ord($bytes[6]) & 0x0f) | 0x40);
    $bytes[8] = chr((ord($bytes[8]) & 0x3f) | 0x80);
    $hex = bin2hex($bytes);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split($hex, 4));
}

function validDate(string $date): bool
{
    if (!preg_match('/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/D', $date)) {
        return false;
    }
    $parsed = DateTimeImmutable::createFromFormat('!Y-m-d', $date);
    return $parsed !== false && $parsed->format('Y-m-d') === $date;
}

function lockBook(PDO $db, int $id): array
{
    return one($db, 'SELECT * FROM buku WHERE id_buku = ? FOR UPDATE', [$id])
        ?? throw new DomainException('Buku tidak ditemukan.');
}

function saveBook(PDO $db, ?int $id, string $title, string $author, int $year, int $total): void
{
    if ($id === null) {
        query($db, 'INSERT INTO buku (judul, penulis, tahun_terbit, stok_total, stok) VALUES (?, ?, ?, ?, ?)',
            [$title, $author, $year, $total, $total]);
        return;
    }

    inTransaction($db, function () use ($db, $id, $title, $author, $year, $total): void {
        $book = lockBook($db, $id);
        $borrowed = (int) $book['stok_total'] - (int) $book['stok'];
        if ($total < $borrowed) {
            throw new DomainException('Stok total tidak boleh kurang dari jumlah buku yang sedang dipinjam.');
        }
        query($db, 'UPDATE buku SET judul = ?, penulis = ?, tahun_terbit = ?, stok_total = ?, stok = ? WHERE id_buku = ?',
            [$title, $author, $year, $total, $total - $borrowed, $id]);
    });
}

function deleteMaster(PDO $db, string $kind, int $id): void
{
    [$sql, $label] = match ($kind) {
        'buku' => ['DELETE FROM buku WHERE id_buku = ?', 'Buku'],
        'anggota' => ["DELETE FROM anggota WHERE id_anggota = ? AND peran IN ('MAHASISWA','DOSEN')", 'Anggota'],
    };

    try {
        if (query($db, $sql, [$id])->rowCount() === 0) {
            throw new DomainException("$label tidak ditemukan.");
        }
    } catch (PDOException $error) {
        if ((int) ($error->errorInfo[1] ?? 0) === 1451) {
            throw new DomainException("$label masih terhubung ke transaksi. Periksa riwayatnya sebelum menghapus.");
        }
        throw $error;
    }
}

function saveMember(PDO $db, ?int $id, array $data): void
{
    $hash = $data['password'] === '' ? null : password_hash($data['password'], PASSWORD_DEFAULT);
    $fields = [$data['name'], $data['address'], $data['phone'], $data['identity'], $data['email'], $data['role'], $data['active'], $hash];

    try {
        if ($id === null) {
            query($db, 'INSERT INTO anggota (nama, alamat, telepon, nomor_identitas, email, peran, aktif, sandi_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', $fields);
            return;
        }

        $updated = query($db, "UPDATE anggota SET nama = ?, alamat = ?, telepon = ?, nomor_identitas = ?, email = ?, peran = ?, aktif = ?, sandi_hash = COALESCE(?, sandi_hash) WHERE id_anggota = ? AND peran IN ('MAHASISWA','DOSEN')",
            [...$fields, $id]);
        if ($updated->rowCount() === 0) {
            throw new DomainException('Anggota tidak ditemukan.');
        }
    } catch (PDOException $error) {
        if ((int) ($error->errorInfo[1] ?? 0) === 1062) {
            throw new DomainException('Email atau nomor identitas sudah terdaftar.');
        }
        throw $error;
    }
}

function existingLoan(PDO $db, string $key, int $book, int $member, string $due): ?int
{
    $row = one($db, 'SELECT id_transaksi, id_buku, id_anggota, tanggal_jatuh_tempo FROM transaksi WHERE kunci_permintaan = ?', [$key]);
    if (!$row) {
        return null;
    }
    if ((int) $row['id_buku'] !== $book || (int) $row['id_anggota'] !== $member || $row['tanggal_jatuh_tempo'] !== $due) {
        throw new DomainException('Formulir ini sudah digunakan. Buka formulir transaksi baru.');
    }
    return (int) $row['id_transaksi'];
}

function createLoan(PDO $db, int $book, int $member, string $due, string $key): int
{
    if (!validDate($due) || !preg_match('/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/D', $key)) {
        throw new DomainException('Periksa tanggal jatuh tempo dan buka ulang formulir bila perlu.');
    }

    try {
        return inTransaction($db, function () use ($db, $book, $member, $due, $key): int {
            $locked = lockBook($db, $book);
            $existing = existingLoan($db, $key, $book, $member, $due);
            if ($existing !== null) {
                return $existing;
            }
            $date = today();
            if ($due < $date) {
                throw new DomainException('Jatuh tempo tidak boleh sebelum tanggal pinjam.');
            }
            if ((int) $locked['stok'] < 1) {
                throw new DomainException('Stok buku habis. Peminjaman tidak tercatat.');
            }

            $memberRow = one($db, "SELECT id_anggota FROM anggota WHERE id_anggota = ? AND aktif = 1 AND peran IN ('MAHASISWA','DOSEN') FOR UPDATE", [$member]);
            if (!$memberRow) {
                throw new DomainException('Anggota tidak ditemukan atau akun sudah nonaktif.');
            }

            query($db, "INSERT INTO transaksi (id_buku, id_anggota, tanggal_pinjam, tanggal_jatuh_tempo, status, kunci_permintaan) VALUES (?, ?, ?, ?, 'DIPINJAM', ?)",
                [$book, $member, $date, $due, $key]);
            $id = (int) $db->lastInsertId();
            query($db, 'UPDATE buku SET stok = stok - 1 WHERE id_buku = ?', [$book]);
            return $id;
        });
    } catch (PDOException $error) {
        if ((int) ($error->errorInfo[1] ?? 0) === 1062) {
            $existing = existingLoan($db, $key, $book, $member, $due);
            if ($existing !== null) {
                return $existing;
            }
        }
        throw $error;
    }
}

function mutateLoan(PDO $db, int $id, callable $operation): mixed
{
    $reference = one($db, 'SELECT id_buku FROM transaksi WHERE id_transaksi = ?', [$id])
        ?? throw new DomainException('Transaksi tidak ditemukan.');

    return inTransaction($db, function () use ($db, $reference, $id, $operation): mixed {
        $book = (int) $reference['id_buku'];
        lockBook($db, $book);
        $row = one($db, 'SELECT * FROM transaksi WHERE id_transaksi = ? FOR UPDATE', [$id])
            ?? throw new DomainException('Transaksi tidak ditemukan.');
        return $operation($row, $book);
    });
}

function updateLoan(PDO $db, int $id, string $borrowed, string $due, string $status, ?string $returned): void
{
    $today = today();
    if (!validDate($borrowed) || !validDate($due) || $borrowed > $today || $due < $borrowed) {
        throw new DomainException('Periksa tanggal pinjam dan jatuh tempo.');
    }
    if (!in_array($status, ['DIPINJAM', 'KEMBALI'], true)) {
        throw new DomainException('Status transaksi tidak dikenal.');
    }
    if ($status === 'KEMBALI' && ($returned === null || !validDate($returned) || $returned < $borrowed || $returned > $today)) {
        throw new DomainException('Tanggal kembali harus berada di antara tanggal pinjam dan hari ini.');
    }
    if ($status === 'DIPINJAM' && $returned !== null) {
        throw new DomainException('Kosongkan tanggal kembali jika status masih dipinjam.');
    }

    mutateLoan($db, $id, function (array $row, int $book) use ($db, $id, $borrowed, $due, $status, $returned): void {
        if ($row['status'] === 'KEMBALI' && $status === 'DIPINJAM') {
            throw new DomainException('Transaksi selesai tidak dapat dibuka ulang. Buat transaksi baru jika diperlukan.');
        }
        query($db, 'UPDATE transaksi SET tanggal_pinjam = ?, tanggal_jatuh_tempo = ?, status = ?, tanggal_kembali = ? WHERE id_transaksi = ?',
            [$borrowed, $due, $status, $returned, $id]);
        if ($row['status'] === 'DIPINJAM' && $status === 'KEMBALI') {
            query($db, 'UPDATE buku SET stok = stok + 1 WHERE id_buku = ?', [$book]);
        }
    });
}

function returnLoan(PDO $db, int $id): bool
{
    return mutateLoan($db, $id, function (array $row, int $book) use ($db, $id): bool {
        if ($row['status'] === 'KEMBALI') {
            return false;
        }
        $date = today();
        if ($date < $row['tanggal_pinjam']) {
            throw new DomainException('Tanggal sistem lebih awal daripada tanggal pinjam.');
        }
        query($db, "UPDATE transaksi SET status = 'KEMBALI', tanggal_kembali = ? WHERE id_transaksi = ?", [$date, $id]);
        query($db, 'UPDATE buku SET stok = stok + 1 WHERE id_buku = ?', [$book]);
        return true;
    });
}

function deleteLoan(PDO $db, int $id): void
{
    mutateLoan($db, $id, function (array $row, int $book) use ($db, $id): void {
        query($db, 'DELETE FROM transaksi WHERE id_transaksi = ?', [$id]);
        if ($row['status'] === 'DIPINJAM') {
            query($db, 'UPDATE buku SET stok = stok + 1 WHERE id_buku = ?', [$book]);
        }
    });
}
