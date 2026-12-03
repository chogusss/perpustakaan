<?php
declare(strict_types=1);

function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function url(string $page, array $params = []): string
{
    return '?' . http_build_query(['page' => $page] + $params);
}

function redirect(string $page, array $params = []): never
{
    header('Location: ' . url($page, $params), true, 303);
    exit;
}

function getString(string $key): string
{
    return is_string($_GET[$key] ?? null) ? $_GET[$key] : '';
}

function postString(string $key): string
{
    return is_string($_POST[$key] ?? null) ? $_POST[$key] : '';
}

function positiveId(string $input): ?int
{
    $value = filter_var($input, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    return $value === false ? null : $value;
}

function fieldId(string $key): int
{
    return positiveId(postString($key)) ?? throw new DomainException('Masukkan ID yang valid.');
}

function textField(string $key, string $label, int $max): string
{
    $value = trim(postString($key));
    if (!preg_match('/^[^\r\n]{1,' . $max . '}$/uD', $value)) {
        throw new DomainException("$label harus berisi 1 sampai $max karakter.");
    }
    return $value;
}

function prefixPattern(string $text): string
{
    return strtr($text, ['!' => '!!', '%' => '!%', '_' => '!_']) . '%';
}

function csrfToken(): string
{
    return $_SESSION['csrf'] ??= bin2hex(random_bytes(32));
}

function csrfInput(): void
{
    echo '<input type="hidden" name="csrf" value="' . e(csrfToken()) . '">';
}

function flash(string $message, string $kind = 'success'): void
{
    $_SESSION['flash'] = ['text' => $message, 'kind' => $kind];
}

function requireStaff(?array $user): void
{
    if ($user === null || $user['peran'] !== 'STAF') {
        http_response_code(403);
        echo 'Akses ini khusus staf perpustakaan.';
        exit;
    }
}

function pageWindow(int $total, int $size = 15): array
{
    $pages = max(1, (int) ceil($total / $size));
    $current = min($pages, positiveId(getString('p')) ?? 1);
    return [$current, $pages, ($current - 1) * $size, $size];
}

function roleLabel(string $role): string
{
    return match ($role) {
        'STAF' => 'Staf perpustakaan',
        'MAHASISWA' => 'Mahasiswa',
        'DOSEN' => 'Dosen',
        default => 'Anggota',
    };
}

function loanStatus(array $row): array
{
    if ($row['tanggal_kembali'] !== null) {
        return ['Selesai', 'done'];
    }
    return $row['tanggal_jatuh_tempo'] < today() ? ['Terlambat', 'late'] : ['Dipinjam', 'active'];
}

function confirmDelete(): void
{
    if (postString('konfirmasi') !== '1') {
        throw new DomainException('Centang konfirmasi sebelum menghapus data.');
    }
}
