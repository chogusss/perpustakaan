<?php
declare(strict_types=1);

require dirname(__DIR__) . '/app/database.php';
require dirname(__DIR__) . '/app/http.php';
require dirname(__DIR__) . '/app/library.php';

date_default_timezone_set('Asia/Jakarta');
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'none'; style-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
session_start([
    'use_strict_mode' => true,
    'use_only_cookies' => true,
    'cookie_httponly' => true,
    'cookie_samesite' => 'Lax',
    'cookie_secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
]);

$config = require dirname(__DIR__) . '/config.php';
try {
    $db = connect($config);
    $userId = (int) ($_SESSION['id_anggota'] ?? 0);
    $user = $userId ? one($db, 'SELECT id_anggota, nama, peran FROM anggota WHERE id_anggota = ? AND aktif = 1', [$userId]) : null;
    if ($userId && !$user) {
        unset($_SESSION['id_anggota']);
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        require dirname(__DIR__) . '/app/actions.php';
    }

    $message = $_SESSION['flash'] ?? null;
    unset($_SESSION['flash']);
    $staff = $user !== null && $user['peran'] === 'STAF';
    $page = getString('page') ?: ($staff ? 'dashboard' : 'katalog');
    if ($user === null) {
        $page = 'login';
    } elseif ($page === 'login') {
        redirect($staff ? 'dashboard' : 'katalog');
    }

    $staffPages = ['dashboard', 'buku-form', 'anggota', 'anggota-form', 'pinjaman', 'transaksi-form'];
    if (in_array($page, $staffPages, true)) {
        requireStaff($user);
    }
    if ($staff && $page === 'riwayat') {
        redirect('pinjaman');
    }

    require dirname(__DIR__) . '/app/pages.php';
    require dirname(__DIR__) . '/app/views.php';
} catch (Throwable $error) {
    error_log($error::class . ': ' . $error->getMessage());
    http_response_code(500);
    ?>
    <!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Layanan perpustakaan</title><link rel="stylesheet" href="assets/style.css">
    <body class="notice-page"><main><h1>Layanan belum dapat dibuka</h1>
    <p>Pastikan MySQL berjalan dan jalankan penyiapan sesuai README. Jika masalah berlanjut, periksa log PHP.</p>
    <a class="button" href="./">Coba lagi</a></main></body></html>
    <?php
}
