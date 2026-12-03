<?php
declare(strict_types=1);

function formValue(array $old, array $form, string $name, string $field, mixed $default = ''): mixed
{
    return is_string($old[$name] ?? null) ? $old[$name] : ($form[$field] ?? $default);
}

function pager(string $page, ?array $pagination, array $filters): void
{
    if (!$pagination || $pagination[1] < 2) {
        return;
    }
    [$current, $last] = $pagination;
    ?>
    <nav class="pager" aria-label="Paginasi">
      <?php if ($current > 1): ?><a class="button secondary small" href="<?= e(url($page, $filters + ['p' => $current - 1])) ?>">Sebelumnya</a><?php endif; ?>
      <span>Halaman <?= e($current) ?> dari <?= e($last) ?></span>
      <?php if ($current < $last): ?><a class="button secondary small" href="<?= e(url($page, $filters + ['p' => $current + 1])) ?>">Berikutnya</a><?php endif; ?>
    </nav>
    <?php
}

function deleteBox(string $kind, int $id, string $guidance): void
{
    ?>
    <form method="post" class="archive">
      <?php csrfInput(); ?>
      <input type="hidden" name="action" value="<?= e($kind . '-hapus') ?>">
      <input type="hidden" name="id" value="<?= e($id) ?>">
      <p><?= e($guidance) ?></p>
      <label class="confirm-delete"><input type="checkbox" name="konfirmasi" value="1" required> Saya setuju menghapus data ini.</label>
      <button class="button danger" type="submit"><?= e('Hapus ' . $kind) ?></button>
    </form>
    <?php
}

function loanTable(array $loans, bool $staff, bool $allowReturn): void
{
    if (!$loans) {
        echo '<p class="empty">Belum ada transaksi pada tampilan ini.</p>';
        return;
    }
    ?>
    <div class="table-wrap" tabindex="0" aria-label="Daftar transaksi">
      <table>
        <thead><tr><th scope="col">Buku</th>
          <?php if ($staff): ?><th scope="col">Anggota</th><?php endif; ?>
          <th scope="col">Tanggal pinjam</th><th scope="col">Jatuh tempo</th>
          <th scope="col">Tanggal kembali</th><th scope="col">Status</th>
          <?php if ($allowReturn): ?><th scope="col">Tindakan</th><?php endif; ?>
        </tr></thead>
        <tbody>
        <?php foreach ($loans as $row): [$status, $style] = loanStatus($row); ?>
          <tr>
            <th scope="row"><?= e($row['judul']) ?><span class="subtext">Transaksi #<?= e($row['id_transaksi']) ?></span></th>
            <?php if ($staff): ?><td data-label="Anggota"><?= e($row['nama']) ?><span class="subtext"><?= e($row['nomor_identitas']) ?></span></td><?php endif; ?>
            <td class="nowrap" data-label="Tanggal pinjam"><?= e($row['tanggal_pinjam']) ?></td>
            <td class="nowrap" data-label="Jatuh tempo"><?= e($row['tanggal_jatuh_tempo']) ?></td>
            <td class="nowrap" data-label="Tanggal kembali"><?= e($row['tanggal_kembali'] ?? 'Belum kembali') ?></td>
            <td><span class="status <?= e($style) ?>"><?= e($status) ?></span></td>
            <?php if ($allowReturn): ?><td class="action-cell">
              <a class="inline-link" href="<?= e(url('transaksi-form', ['id' => $row['id_transaksi']])) ?>">Ubah / hapus</a>
              <?php if ($row['tanggal_kembali'] === null): ?>
                <form method="post" action="<?= e(url('pinjaman')) ?>">
                  <?php csrfInput(); ?><input type="hidden" name="action" value="kembali">
                  <input type="hidden" name="id" value="<?= e($row['id_transaksi']) ?>">
                  <button class="button secondary small" type="submit">Catat kembali</button>
                </form>
              <?php endif; ?>
            </td><?php endif; ?>
          </tr>
        <?php endforeach; ?>
        </tbody>
      </table>
    </div>
    <?php
}

?><!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($title) ?> | Perpustakaan Unpam</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="<?= $page === 'login' ? 'login-page' : 'app-page' ?>">
<a class="skip" href="#main">Ke isi utama</a>
<?php if ($page === 'login'): ?>
  <main id="main" class="login-layout">
    <div class="login-brand">
      <span class="mark" aria-hidden="true"></span>
      <p>Universitas Pamulang</p>
      <strong>Perpustakaan <br>Unpam</strong>
    </div>
    <section class="login-form">
      <h1>Masuk ke perpustakaan</h1>
      <p>Gunakan akun staf, mahasiswa, atau dosen.</p>
      <?php if ($message): ?><div class="flash <?= e($message['kind']) ?>" role="status"><?= e($message['text']) ?></div><?php endif; ?>
      <form method="post" action="<?= e(url('login')) ?>" class="fields">
        <?php csrfInput(); ?><input type="hidden" name="action" value="login">
        <label>Email <input type="email" name="email" autocomplete="username" required maxlength="191"></label>
        <label>Kata sandi <input type="password" name="password" autocomplete="current-password" required maxlength="72"></label>
        <button class="button" type="submit">Masuk</button>
      </form>
    </section>
  </main>
<?php else: ?>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="<?= e(url($staff ? 'dashboard' : 'katalog')) ?>">
        <span class="mark" aria-hidden="true"></span><span>Perpustakaan <strong>Unpam</strong></span>
      </a>
      <div class="user">
        <span><strong><?= e($user['nama']) ?></strong><small><?= e(roleLabel($user['peran'])) ?></small></span>
        <form method="post" action="<?= e(url('login')) ?>"><?php csrfInput(); ?>
          <input type="hidden" name="action" value="logout"><button class="button inverse small" type="submit">Keluar</button>
        </form>
      </div>
    </div>
  </header>
  <div class="shell">
    <nav class="nav" aria-label="Menu utama">
      <?php
      $menu = $staff ? ['dashboard' => 'Ringkasan', 'katalog' => 'Katalog buku', 'anggota' => 'Anggota', 'pinjaman' => 'Transaksi']
          : ['katalog' => 'Katalog buku', 'riwayat' => 'Riwayat saya'];
      $activeNav = match ($page) { 'buku-form' => 'katalog', 'anggota-form' => 'anggota', 'transaksi-form' => 'pinjaman', default => $page };
      ?>
      <?php foreach ($menu as $key => $label): ?>
        <a href="<?= e(url($key)) ?>"<?= $activeNav === $key ? ' aria-current="page"' : '' ?>><?= e($label) ?></a>
      <?php endforeach; ?>
    </nav>
    <main id="main" class="workspace">
      <div class="page-heading">
        <h1><?= e($title) ?></h1>
        <?php if ($staff && $page === 'katalog'): ?><a class="button" href="<?= e(url('buku-form')) ?>">Tambah buku</a><?php endif; ?>
        <?php if ($page === 'anggota'): ?><a class="button" href="<?= e(url('anggota-form')) ?>">Tambah anggota</a><?php endif; ?>
      </div>
      <?php if ($message): ?><div class="flash <?= e($message['kind']) ?>" role="status"><?= e($message['text']) ?></div><?php endif; ?>
      <?php switch ($page):
          case 'dashboard': ?>
            <section class="stats" aria-label="Ringkasan koleksi dan sirkulasi">
              <?php foreach ($cards as [$label, $value]): ?><div class="stat"><span><?= e($label) ?></span><strong><?= e(number_format($value, 0, ',', '.')) ?></strong></div><?php endforeach; ?>
            </section>
            <section class="panel">
              <div class="panel-head"><h2>Transaksi terbaru</h2><a class="inline-link" href="<?= e(url('pinjaman')) ?>">Buka transaksi</a></div>
              <?php loanTable($loans, true, false); ?>
            </section>
            <?php break; ?>
          <?php case 'katalog': ?>
            <section class="panel">
              <div class="tools"><form method="get" class="search">
                <input type="hidden" name="page" value="katalog">
                <label for="book-search" class="visually-hidden">Cari buku</label>
                <input id="book-search" type="search" name="q" value="<?= e($searchTerm) ?>" maxlength="200" placeholder="Awal judul atau nama penulis">
                <button class="button secondary" type="submit">Cari</button>
                <?php if ($searchTerm !== ''): ?><a class="inline-link" href="<?= e(url('katalog')) ?>">Reset</a><?php endif; ?>
              </form><span class="muted"><?= e($total) ?> judul</span></div>
              <?php if (!$books): ?><p class="empty">Tidak ada buku yang sesuai.</p>
              <?php else: ?>
                <div class="table-wrap" tabindex="0" aria-label="Daftar buku">
                <table><thead><tr><th scope="col">Judul</th><th scope="col">Penulis</th><th scope="col">Tahun</th>
                  <th scope="col">Stok</th><?php if ($staff): ?><th scope="col">Tindakan</th><?php endif; ?>
                </tr></thead><tbody>
                  <?php foreach ($books as $book): ?>
                    <tr><th scope="row"><?= e($book['judul']) ?><span class="subtext">ID <?= e($book['id_buku']) ?></span></th>
                      <td data-label="Penulis"><?= e($book['penulis']) ?></td><td data-label="Tahun"><?= e($book['tahun_terbit']) ?></td>
                      <td class="nowrap" data-label="Stok"><span class="status <?= (int) $book['stok'] ? 'done' : 'late' ?>"><?= e($book['stok']) ?> dari <?= e($book['stok_total']) ?></span></td>
                      <?php if ($staff): ?><td class="action-cell">
                        <a class="inline-link" href="<?= e(url('buku-form', ['id' => $book['id_buku']])) ?>">Ubah</a>
                        <?php if ((int) $book['stok']): ?><a class="inline-link" href="<?= e(url('pinjaman', ['buku' => $book['id_buku']])) ?>">Pinjam</a><?php endif; ?>
                      </td><?php endif; ?>
                    </tr>
                  <?php endforeach; ?>
                </tbody></table></div>
              <?php endif; ?>
              <?php pager($page, $pagination, $filters); ?>
            </section>
            <?php break; ?>
          <?php case 'buku-form': ?>
            <section class="panel form-panel">
              <form method="post" class="fields">
                <?php csrfInput(); ?><input type="hidden" name="action" value="buku-simpan"><input type="hidden" name="id" value="<?= e($id ?? '') ?>">
                <label>Judul <input name="judul" maxlength="200" required value="<?= e(formValue($old, $form, 'judul', 'judul')) ?>"></label>
                <label>Penulis <input name="penulis" maxlength="150" required value="<?= e(formValue($old, $form, 'penulis', 'penulis')) ?>"></label>
                <div class="pair">
                  <label>Tahun terbit <input type="number" name="tahun" min="1000" max="<?= (int) date('Y') + 1 ?>" required value="<?= e(formValue($old, $form, 'tahun', 'tahun_terbit')) ?>"></label>
                  <label>Stok total <input type="number" name="stok" min="0" max="1000000" required value="<?= e(formValue($old, $form, 'stok', 'stok_total', 1)) ?>"></label>
                </div>
                <div class="actions"><button class="button" type="submit">Simpan buku</button><a class="button secondary" href="<?= e(url('katalog')) ?>">Batal</a></div>
              </form>
              <?php if ($id) deleteBox('buku', $id, 'Buku hanya dapat dihapus jika belum terhubung ke transaksi.'); ?>
            </section>
            <?php break; ?>
          <?php case 'anggota': ?>
            <section class="panel">
              <div class="tools"><form method="get" class="search">
                <input type="hidden" name="page" value="anggota">
                <label for="member-search" class="visually-hidden">Cari anggota</label>
                <input id="member-search" type="search" name="q" value="<?= e($searchTerm) ?>" maxlength="150" placeholder="Awal nama atau nomor identitas">
                <button class="button secondary" type="submit">Cari</button>
                <?php if ($searchTerm !== ''): ?><a class="inline-link" href="<?= e(url('anggota')) ?>">Reset</a><?php endif; ?>
              </form><span class="muted"><?= e($total) ?> anggota</span></div>
              <?php if (!$members): ?><p class="empty">Tidak ada anggota yang sesuai.</p>
              <?php else: ?>
                <div class="table-wrap" tabindex="0" aria-label="Daftar anggota">
                <table><thead><tr><th scope="col">Nama</th><th scope="col">Nomor identitas</th><th scope="col">Kontak</th><th scope="col">Jenis anggota</th><th scope="col">Status</th><th scope="col">Tindakan</th></tr></thead>
                <tbody><?php foreach ($members as $member): ?>
                  <tr><th scope="row"><?= e($member['nama']) ?><span class="subtext"><?= e($member['email']) ?> / ID <?= e($member['id_anggota']) ?></span></th>
                    <td data-label="Nomor identitas"><?= e($member['nomor_identitas']) ?></td>
                    <td data-label="Kontak"><?= e($member['telepon']) ?><span class="subtext"><?= e($member['alamat']) ?></span></td><td><?= e(roleLabel($member['peran'])) ?></td>
                    <td><span class="status <?= (int) $member['aktif'] ? 'done' : 'late' ?>"><?= (int) $member['aktif'] ? 'Aktif' : 'Nonaktif' ?></span></td>
                    <td class="action-cell"><a class="inline-link" href="<?= e(url('anggota-form', ['id' => $member['id_anggota']])) ?>">Ubah</a>
                      <?php if ((int) $member['aktif']): ?><a class="inline-link" href="<?= e(url('pinjaman', ['anggota' => $member['id_anggota']])) ?>">Pinjam</a><?php endif; ?>
                    </td>
                  </tr>
                <?php endforeach; ?></tbody></table></div>
              <?php endif; ?>
              <?php pager($page, $pagination, $filters); ?>
            </section>
            <?php break; ?>
          <?php case 'anggota-form':
              $role = formValue($old, $form, 'peran', 'peran', 'MAHASISWA');
              $enabled = (int) formValue($old, $form, 'aktif', 'aktif', 1);
              ?>
            <section class="panel form-panel">
              <form method="post" class="fields">
                <?php csrfInput(); ?><input type="hidden" name="action" value="anggota-simpan"><input type="hidden" name="id" value="<?= e($id ?? '') ?>">
                <label>Nama <input name="nama" maxlength="150" required value="<?= e(formValue($old, $form, 'nama', 'nama')) ?>"></label>
                <label>Email <input type="email" name="email" maxlength="191" required value="<?= e(formValue($old, $form, 'email', 'email')) ?>"></label>
                <div class="pair">
                  <label>Nomor identitas <input name="identitas" maxlength="40" required value="<?= e(formValue($old, $form, 'identitas', 'nomor_identitas')) ?>"></label>
                  <label>Jenis anggota <select name="peran">
                    <option value="MAHASISWA"<?= $role === 'MAHASISWA' ? ' selected' : '' ?>>Mahasiswa</option>
                    <option value="DOSEN"<?= $role === 'DOSEN' ? ' selected' : '' ?>>Dosen</option>
                  </select></label>
                </div>
                <label>Alamat <input name="alamat" maxlength="255" required value="<?= e(formValue($old, $form, 'alamat', 'alamat')) ?>"></label>
                <label>Telepon <input type="tel" name="telepon" maxlength="25" required value="<?= e(formValue($old, $form, 'telepon', 'telepon')) ?>"></label>
                <label>Status <select name="aktif"><option value="1"<?= $enabled === 1 ? ' selected' : '' ?>>Aktif</option><option value="0"<?= $enabled === 0 ? ' selected' : '' ?>>Nonaktif</option></select></label>
                <label><?= $id ? 'Kata sandi baru' : 'Kata sandi awal' ?>
                  <input type="password" name="password" minlength="12" maxlength="72" autocomplete="new-password"<?= $id ? '' : ' required' ?>>
                  <small><?= $id ? 'Biarkan kosong untuk mempertahankan kata sandi sebelumnya.' : 'Gunakan minimal 12 karakter.' ?></small>
                </label>
                <div class="actions"><button class="button" type="submit">Simpan anggota</button><a class="button secondary" href="<?= e(url('anggota')) ?>">Batal</a></div>
              </form>
              <?php if ($id) deleteBox('anggota', $id, 'Anggota hanya dapat dihapus jika belum terhubung ke transaksi.'); ?>
            </section>
            <?php break; ?>
          <?php case 'transaksi-form':
            $editStatus = formValue($old, $form, 'status', 'status');
            ?>
            <section class="panel form-panel">
              <div class="transaction-summary">
                <strong><?= e($form['judul']) ?></strong><span><?= e($form['nama']) ?> / Transaksi #<?= e($form['id_transaksi']) ?></span>
              </div>
              <form method="post" class="fields">
                <?php csrfInput(); ?><input type="hidden" name="action" value="transaksi-simpan"><input type="hidden" name="id" value="<?= e($id) ?>">
                <div class="pair">
                  <label>Tanggal pinjam <input type="date" name="tanggal_pinjam" max="<?= e(today()) ?>" required value="<?= e(formValue($old, $form, 'tanggal_pinjam', 'tanggal_pinjam')) ?>"></label>
                  <label>Jatuh tempo <input type="date" name="jatuh_tempo" required value="<?= e(formValue($old, $form, 'jatuh_tempo', 'tanggal_jatuh_tempo')) ?>"></label>
                </div>
                <div class="pair">
                  <label>Status <select name="status">
                    <?php if ($form['status'] === 'DIPINJAM'): ?><option value="DIPINJAM"<?= $editStatus === 'DIPINJAM' ? ' selected' : '' ?>>Dipinjam</option><?php endif; ?>
                    <option value="KEMBALI"<?= $editStatus === 'KEMBALI' ? ' selected' : '' ?>>Kembali</option>
                  </select></label>
                  <label>Tanggal kembali <input type="date" name="tanggal_kembali" max="<?= e(today()) ?>" value="<?= e(formValue($old, $form, 'tanggal_kembali', 'tanggal_kembali')) ?>"><small>Isi jika status Kembali.</small></label>
                </div>
                <div class="actions"><button class="button" type="submit">Simpan transaksi</button><a class="button secondary" href="<?= e(url('pinjaman')) ?>">Batal</a></div>
              </form>
              <?php deleteBox('transaksi', $id, 'Jika transaksi masih dipinjam, satu eksemplar dikembalikan ke stok.'); ?>
            </section>
            <?php break; ?>
          <?php case 'pinjaman': ?>
            <section class="panel entry-panel">
              <h2>Catat peminjaman</h2>
              <p>Pilih ID dari daftar saran atau masukkan ID dari menu Anggota dan Katalog buku.</p>
              <form method="post" class="loan-entry">
                <?php csrfInput(); ?><input type="hidden" name="action" value="pinjam"><input type="hidden" name="kunci" value="<?= e(requestKey()) ?>">
                <label>ID anggota <input name="anggota" inputmode="numeric" pattern="[0-9]+" required list="member-options" value="<?= e($memberChoice ?? '') ?>">
                  <datalist id="member-options"><?php foreach ($memberOptions as $option): ?><option value="<?= e($option['id_anggota']) ?>"><?= e($option['nama']) ?></option><?php endforeach; ?></datalist>
                </label>
                <label>ID buku <input name="buku" inputmode="numeric" pattern="[0-9]+" required list="book-options" value="<?= e($bookChoice ?? '') ?>">
                  <datalist id="book-options"><?php foreach ($bookOptions as $option): ?><option value="<?= e($option['id_buku']) ?>"><?= e($option['judul']) ?></option><?php endforeach; ?></datalist>
                </label>
                <label>Jatuh tempo <input type="date" name="jatuh_tempo" min="<?= e(today()) ?>" required value="<?= e($due) ?>"></label>
                <button class="button" type="submit">Simpan peminjaman</button>
              </form>
            </section>
            <?php /* Sirkulasi dan riwayat berbagi tampilan daftar. */ ?>
          <?php case 'riwayat': ?>
            <section class="panel">
              <div class="panel-head transactions-head">
                <h2><?= $staff ? 'Daftar transaksi' : 'Peminjaman saya' ?></h2>
                <nav class="tabs" aria-label="Filter transaksi">
                <?php foreach (['' => 'Semua', 'aktif' => 'Aktif', 'selesai' => 'Selesai'] as $key => $label): ?>
                  <a href="<?= e(url($page, $key === '' ? [] : ['status' => $key])) ?>"<?= $status === $key ? ' aria-current="page"' : '' ?>><?= e($label) ?></a>
                <?php endforeach; ?>
                </nav>
              </div>
              <?php loanTable($loans, $staff, $staff); pager($page, $pagination, $filters); ?>
            </section>
            <?php break; ?>
          <?php default: ?>
            <p>Halaman yang diminta tidak tersedia.</p>
            <a class="button" href="<?= e(url('katalog')) ?>">Buka katalog</a>
      <?php endswitch; ?>
    </main>
  </div>
<?php endif; ?>
</body>
</html>
