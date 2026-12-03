<?php
declare(strict_types=1);

if (!hash_equals(csrfToken(), postString('csrf'))) {
    http_response_code(403);
    echo 'Formulir kedaluwarsa. Buka kembali halaman lalu ulangi tindakan.';
    exit;
}

$action = postString('action');

if ($action === 'login') {
    if ($user !== null) {
        redirect($user['peran'] === 'STAF' ? 'dashboard' : 'katalog');
    }
    $sleepUntil = (int) ($_SESSION['login_until'] ?? 0);
    if ($sleepUntil > time()) {
        flash('Terlalu banyak percobaan. Tunggu satu menit sebelum mencoba lagi.', 'error');
        redirect('login');
    }
    $email = strtolower(trim(postString('email')));
    $password = postString('password');
    $account = strlen($email) <= 191 && strlen($password) <= 72
        ? one($db, 'SELECT id_anggota, sandi_hash, peran, aktif FROM anggota WHERE email = ?', [$email])
        : null;
    $fallbackHash = '$2y$12$RKPAXmTuB.Ai7L36Y178A.6t2qZ3GiiD4CRUGrduR1h4bXUgqFPQ.';
    $valid = strlen($password) <= 72 && !str_contains($password, "\0") && password_verify($password, $account['sandi_hash'] ?? $fallbackHash);
    if (!$valid || !$account || !(int) $account['aktif']) {
        $_SESSION['login_attempts'] = (int) ($_SESSION['login_attempts'] ?? 0) + 1;
        if ($_SESSION['login_attempts'] >= 6) {
            $_SESSION['login_until'] = time() + 60;
            $_SESSION['login_attempts'] = 0;
        }
        flash('Email atau kata sandi tidak cocok, atau akun sudah nonaktif.', 'error');
        redirect('login');
    }
    session_regenerate_id(true);
    $_SESSION = ['id_anggota' => (int) $account['id_anggota']];
    redirect($account['peran'] === 'STAF' ? 'dashboard' : 'katalog');
}

if ($action === 'logout') {
    $_SESSION = [];
    session_regenerate_id(true);
    flash('Anda sudah keluar.');
    redirect('login');
}

requireStaff($user);
$destination = 'dashboard';
$params = [];

try {
    switch ($action) {
        case 'buku-simpan':
            $destination = 'buku-form';
            $id = postString('id') !== '' ? fieldId('id') : null;
            $params = $id ? ['id' => $id] : [];
            $title = textField('judul', 'Judul', 200);
            $author = textField('penulis', 'Penulis', 150);
            $year = positiveId(postString('tahun'));
            $stock = filter_var(postString('stok'), FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => 1000000]]);
            if ($year === null || $year < 1000 || $year > (int) date('Y') + 1 || $stock === false) {
                throw new DomainException('Periksa tahun terbit dan stok total.');
            }
            saveBook($db, $id, $title, $author, $year, $stock);
            flash($id ? 'Perubahan buku disimpan.' : 'Buku baru ditambahkan.');
            redirect('katalog');

        case 'buku-hapus':
        case 'anggota-hapus':
            $kind = $action === 'buku-hapus' ? 'buku' : 'anggota';
            $destination = $kind . '-form';
            $id = fieldId('id');
            $params = ['id' => $id];
            confirmDelete();
            deleteMaster($db, $kind, $id);
            flash(ucfirst($kind) . ' dihapus.');
            redirect($kind === 'buku' ? 'katalog' : 'anggota');

        case 'anggota-simpan':
            $destination = 'anggota-form';
            $id = postString('id') !== '' ? fieldId('id') : null;
            $params = $id ? ['id' => $id] : [];
            $name = textField('nama', 'Nama', 150);
            $email = strtolower(textField('email', 'Email', 191));
            $identity = textField('identitas', 'Nomor identitas', 40);
            $address = textField('alamat', 'Alamat', 255);
            $phone = textField('telepon', 'Telepon', 25);
            if (!preg_match('/^\+?[0-9][0-9() -]{5,23}[0-9]$/D', $phone)) {
                throw new DomainException('Masukkan nomor telepon yang valid.');
            }
            $role = postString('peran');
            $active = postString('aktif') === '1' ? 1 : 0;
            $password = postString('password');
            if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !in_array($role, ['MAHASISWA', 'DOSEN'], true)) {
                throw new DomainException('Periksa email dan jenis anggota.');
            }
            if (($id === null || $password !== '') && (strlen($password) < 12 || strlen($password) > 72 || str_contains($password, "\0"))) {
                throw new DomainException('Kata sandi harus berisi 12 sampai 72 byte dan karakter yang valid.');
            }
            saveMember($db, $id, compact('name', 'email', 'identity', 'address', 'phone', 'role', 'active', 'password'));
            flash($id ? 'Perubahan anggota disimpan.' : 'Anggota baru didaftarkan.');
            redirect('anggota');

        case 'pinjam':
            $destination = 'pinjaman';
            $member = fieldId('anggota');
            $book = fieldId('buku');
            $params = ['anggota' => $member, 'buku' => $book];
            $id = createLoan($db, $book, $member, postString('jatuh_tempo'), strtolower(postString('kunci')));
            flash("Peminjaman #$id tercatat.");
            redirect('pinjaman', ['status' => 'aktif']);

        case 'kembali':
            $destination = 'pinjaman';
            $id = fieldId('id');
            $changed = returnLoan($db, $id);
            flash($changed ? "Pengembalian #$id tercatat." : "Pengembalian #$id sudah tercatat.");
            redirect('pinjaman', ['status' => 'selesai']);

        case 'transaksi-simpan':
            $destination = 'transaksi-form';
            $id = fieldId('id');
            $params = ['id' => $id];
            $returned = postString('tanggal_kembali');
            updateLoan($db, $id, postString('tanggal_pinjam'), postString('jatuh_tempo'), postString('status'), $returned === '' ? null : $returned);
            flash('Perubahan transaksi tersimpan.');
            redirect('pinjaman');

        case 'transaksi-hapus':
            $destination = 'transaksi-form';
            $id = fieldId('id');
            $params = ['id' => $id];
            confirmDelete();
            deleteLoan($db, $id);
            flash('Transaksi dihapus.');
            redirect('pinjaman');

        default:
            http_response_code(400);
            echo 'Tindakan tidak dikenali.';
            exit;
    }
} catch (DomainException $error) {
    if (in_array($action, ['buku-simpan', 'anggota-simpan', 'transaksi-simpan'], true)) {
        $old = $_POST;
        unset($old['password'], $old['csrf']);
        $_SESSION['old'] = $old;
    }
    flash($error->getMessage(), 'error');
    redirect($destination, $params);
}
