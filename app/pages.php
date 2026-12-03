<?php
declare(strict_types=1);

$title = match ($page) {
    'login' => 'Masuk',
    'dashboard' => 'Ringkasan',
    'katalog' => 'Katalog buku',
    'buku-form' => 'Data buku',
    'anggota' => 'Anggota',
    'anggota-form' => 'Data anggota',
    'pinjaman' => 'Transaksi',
    'transaksi-form' => 'Ubah transaksi',
    'riwayat' => 'Riwayat saya',
    default => 'Halaman tidak ditemukan',
};

$loanColumns = 'SELECT p.*, b.judul, a.nama, a.nomor_identitas FROM transaksi p
                JOIN buku b ON b.id_buku = p.id_buku JOIN anggota a ON a.id_anggota = p.id_anggota';
$old = $_SESSION['old'] ?? [];
unset($_SESSION['old']);
$searchTerm = trim(getString('q'));
if (strlen($searchTerm) > 600) {
    $searchTerm = '';
}
$filters = $searchTerm !== '' ? ['q' => $searchTerm] : [];
$pagination = null;

switch ($page) {
    case 'login':
        break;

    case 'dashboard':
        $cards = [
            ['Judul aktif', countRows($db, 'SELECT COUNT(*) FROM buku')],
            ['Anggota aktif', countRows($db, "SELECT COUNT(*) FROM anggota WHERE aktif = 1 AND peran IN ('MAHASISWA','DOSEN')")],
            ['Pinjaman aktif', countRows($db, 'SELECT COUNT(*) FROM transaksi WHERE tanggal_kembali IS NULL')],
            ['Terlambat', countRows($db, 'SELECT COUNT(*) FROM transaksi WHERE tanggal_kembali IS NULL AND tanggal_jatuh_tempo < ?', [today()])],
        ];
        $loans = all($db, $loanColumns . ' ORDER BY p.id_transaksi DESC LIMIT 6');
        break;

    case 'katalog':
        $where = '';
        $params = [];
        if ($searchTerm !== '') {
            $where .= " WHERE (judul LIKE ? ESCAPE '!' OR penulis LIKE ? ESCAPE '!')";
            $params = array_fill(0, 2, prefixPattern($searchTerm));
        }
        $total = countRows($db, "SELECT COUNT(*) FROM buku $where", $params);
        [$current, $last, $offset, $limit] = pageWindow($total);
        $pagination = [$current, $last];
        $books = all($db, "SELECT * FROM buku $where ORDER BY judul, id_buku LIMIT $limit OFFSET $offset", $params);
        break;

    case 'anggota':
        $where = "WHERE a.peran IN ('MAHASISWA','DOSEN')";
        $params = [];
        if ($searchTerm !== '') {
            $where .= " AND (a.nama LIKE ? ESCAPE '!' OR a.nomor_identitas LIKE ? ESCAPE '!')";
            $params = array_fill(0, 2, prefixPattern($searchTerm));
        }
        $total = countRows($db, "SELECT COUNT(*) FROM anggota a $where", $params);
        [$current, $last, $offset, $limit] = pageWindow($total);
        $pagination = [$current, $last];
        $members = all($db, "SELECT a.id_anggota, a.nama, a.alamat, a.telepon, a.nomor_identitas, a.email, a.peran, a.aktif FROM anggota a $where ORDER BY a.nama, a.id_anggota LIMIT $limit OFFSET $offset", $params);
        break;

    case 'buku-form':
    case 'anggota-form':
        $id = positiveId(getString('id'));
        $form = [];
        if ($id) {
            $form = $page === 'buku-form'
                ? one($db, 'SELECT * FROM buku WHERE id_buku = ?', [$id])
                : one($db, "SELECT a.id_anggota, a.nama, a.alamat, a.telepon, a.nomor_identitas, a.email, a.peran, a.aktif FROM anggota a WHERE a.id_anggota = ? AND a.peran IN ('MAHASISWA','DOSEN')", [$id]);
            if (!$form) {
                flash('Data tidak ditemukan.', 'error');
                redirect($page === 'buku-form' ? 'katalog' : 'anggota');
            }
        }
        $title = ($id ? 'Ubah ' : 'Tambah ') . ($page === 'buku-form' ? 'buku' : 'anggota');
        break;

    case 'pinjaman':
    case 'riwayat':
        $status = getString('status');
        $status = in_array($status, ['aktif', 'selesai'], true) ? $status : '';
        $filters = $status !== '' ? ['status' => $status] : [];
        $conditions = [];
        $params = [];
        if ($page === 'riwayat') {
            $conditions[] = 'p.id_anggota = ?';
            $params[] = (int) $user['id_anggota'];
        }
        if ($status !== '') {
            $conditions[] = $status === 'aktif' ? 'p.tanggal_kembali IS NULL' : 'p.tanggal_kembali IS NOT NULL';
        }
        $where = $conditions ? 'WHERE ' . implode(' AND ', $conditions) : '';
        $total = countRows($db, "SELECT COUNT(*) FROM transaksi p $where", $params);
        [$current, $last, $offset, $limit] = pageWindow($total);
        $pagination = [$current, $last];
        $loans = all($db, "$loanColumns $where ORDER BY p.tanggal_pinjam DESC, p.id_transaksi DESC LIMIT $limit OFFSET $offset", $params);
        if ($page === 'pinjaman') {
            $memberChoice = positiveId(getString('anggota'));
            $bookChoice = positiveId(getString('buku'));
            $memberOptions = all($db, "SELECT a.id_anggota, a.nama FROM anggota a WHERE a.aktif = 1 AND a.peran IN ('MAHASISWA','DOSEN') ORDER BY a.id_anggota LIMIT 40");
            $bookOptions = all($db, 'SELECT id_buku, judul FROM buku WHERE stok > 0 ORDER BY id_buku LIMIT 40');
            $due = (new DateTimeImmutable(today()))->modify('+' . max(1, min(365, (int) $config['loan_days'])) . ' days')->format('Y-m-d');
        }
        break;

    case 'transaksi-form':
        $id = positiveId(getString('id'));
        $form = $id ? one($db, $loanColumns . ' WHERE p.id_transaksi = ?', [$id]) : null;
        if (!$form) {
            flash('Transaksi tidak ditemukan.', 'error');
            redirect('pinjaman');
        }
        break;

    default:
        http_response_code(404);
}
