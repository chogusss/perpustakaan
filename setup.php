<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

require __DIR__ . '/app/database.php';
require __DIR__ . '/app/library.php';
date_default_timezone_set('Asia/Jakarta');

if ($argc > 2 || ($argc === 2 && $argv[1] !== '--demo')) {
    fwrite(STDERR, "Penggunaan: php setup.php [--demo]\n");
    exit(1);
}

$config = require __DIR__ . '/config.php';
$demo = $argc === 2;

try {
    try {
        $db = connect($config);
    } catch (PDOException $error) {
        if ((int) ($error->errorInfo[1] ?? 0) !== 1049) {
            throw $error;
        }
        $server = connect($config, false);
        $name = $config['database'];
        $server->exec("CREATE DATABASE IF NOT EXISTS `$name` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
        $db = connect($config);
    }

    $tables = array_column(all($db, "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()"), 'TABLE_NAME');
    if (array_diff($tables, ['buku', 'anggota', 'transaksi'])) {
        throw new RuntimeException('Basis data berisi tabel dari skema lain. Pilih basis data kosong di config.local.php agar data lama tetap aman.');
    }
    if (in_array('anggota', $tables, true)) {
        $columns = array_column(all($db, 'SHOW COLUMNS FROM anggota'), 'Field');
        if (array_diff(['email', 'sandi_hash', 'peran', 'aktif'], $columns)) {
            throw new RuntimeException('Struktur anggota memakai skema lama. Pilih basis data kosong di config.local.php.');
        }
    }

    $schema = file_get_contents(__DIR__ . '/database/schema.sql');
    if ($schema === false) {
        throw new RuntimeException('Skema SQL tidak ditemukan.');
    }
    foreach (explode(';', $schema) as $ddl) {
        $ddl = trim($ddl);
        if ($ddl !== '' && !preg_match('/^(CREATE DATABASE|USE )/i', $ddl)) {
            $db->exec($ddl);
        }
    }

    if (countRows($db, "SELECT COUNT(*) FROM anggota WHERE peran = 'STAF'") > 0) {
        echo "Basis data sudah memiliki akun. Data yang ada tetap digunakan.\n";
        exit;
    }

    $password = $demo ? 'DemoPerpus!2026' : bin2hex(random_bytes(10));
    $staffEmail = 'staf@perpus.test';
    inTransaction($db, function () use ($db, $demo, $password, $staffEmail): void {
        query($db, "INSERT INTO anggota (email, sandi_hash, nama, peran, nomor_identitas, alamat, telepon) VALUES (?, ?, ?, 'STAF', 'STF-001', '', '')",
            [$staffEmail, password_hash($password, PASSWORD_DEFAULT), 'Staf Perpustakaan']);
        if ($demo) {
            foreach ([
                ['Rani Pratama', 'mahasiswa@perpus.test', 'MAHASISWA', 'MHS-001', 'Jl. Pendidikan No. 3, Pamulang', '081200001001'],
                ['Aditya Hakim', 'dosen@perpus.test', 'DOSEN', 'DSN-001', 'Jl. Kampus No. 5, Pamulang', '081200001002'],
            ] as [$name, $email, $role, $identity, $address, $phone]) {
                saveMember($db, null, compact('name', 'email', 'role', 'identity', 'address', 'phone', 'password') + ['active' => 1]);
            }
            foreach ([
                ['Algoritma dan Struktur Data', 'Dewi Lestari', 2023, 1],
                ['Basis Data Relasional', 'Arif Hidayat', 2024, 5],
                ['Pemrograman Web dengan PHP', 'Nadia Pertiwi', 2025, 4],
                ['Perancangan Sistem Informasi', 'Rizki Putra', 2024, 2],
                ['Rekayasa Perangkat Lunak', 'Intan Permata', 2023, 3],
                ['Statistika untuk Informatika', 'Reno Saputra', 2022, 2],
            ] as [$title, $author, $year, $stock]) {
                saveBook($db, null, $title, $author, $year, $stock);
            }
        }
    });

    echo "Basis data siap.\n";
    echo "Akun staf: $staffEmail\nKata sandi: $password\n";
    if ($demo) {
        echo "Akun mahasiswa: mahasiswa@perpus.test\nAkun dosen: dosen@perpus.test\nKedua akun demo memakai kata sandi yang sama dengan staf.\n";
    }
} catch (Throwable $error) {
    fwrite(STDERR, "Penyiapan gagal.\n");
    fwrite(STDERR, $error->getMessage() . "\n");
    exit(1);
}
