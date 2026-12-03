# Perpustakaan Unpam · Tahap 2 dengan tiga tabel

Aplikasi untuk studi kasus asesmen Analis Program. PHP native dan PDO MySQL menjalankan CRUD buku, anggota, serta transaksi. Basis data bawaan bernama `perpustakaan` dan berisi tiga tabel, yaitu `buku`, `anggota`, dan `transaksi`. Login tetap tersedia karena `anggota` juga menyimpan email, hash kata sandi, peran, dan status aktif. Baris staf dipakai untuk administrasi, sehingga hanya mahasiswa dan dosen yang tampil di daftar anggota dan dapat meminjam.

## Instalasi Windows dengan PHP dari XAMPP

1. Ekstrak folder `perpustakaan-3-tabel`. Aktifkan layanan MySQL atau layanan basis data XAMPP. Untuk mengikuti lingkungan pengujian, gunakan MySQL 8.4 dan PHP 8.4 dengan ekstensi `pdo_mysql`. Beberapa paket XAMPP menyediakan MariaDB pada layanan berlabel MySQL. Untuk meniru pengujian, arahkan konfigurasi aplikasi ke layanan MySQL 8.4.
2. Buka PowerShell di dalam folder proyek. Jika host, port, pengguna, atau kata sandi berbeda dari `127.0.0.1:3306`, `root`, dan kata sandi kosong, salin `config.example.php` menjadi `config.local.php`, lalu ubah nilainya.
3. Jika Ketua pernah memasang paket yang memakai empat tabel, pilih basis data kosong di `config.local.php`, misalnya dengan mengatur `'database' => 'perpustakaan_3_tabel'`. Penyiapan memeriksa skema dan berhenti bila menemukan tabel versi lama. Untuk asesmen yang mewajibkan nama `perpustakaan`, gunakan nama bawaan pada instans MySQL yang masih kosong. Impor phpMyAdmin dari langkah berikut selalu memakai nama `perpustakaan` pada skrip SQL.
4. Jalankan perintah berikut. Ubah alamat PHP jika XAMPP terpasang di lokasi lain.

   ```powershell
   & "C:\xampp\php\php.exe" setup.php --demo
   & "C:\xampp\php\php.exe" -S 127.0.0.1:8000 -t public
   ```

   Jika PHP sudah ada di PATH, gunakan `php setup.php --demo` dan `php -S 127.0.0.1:8000 -t public`. Skrip penyiapan membuat skema jika belum ada dan memasukkan data demo ketika belum ada akun. Menjalankan skrip lagi akan menggunakan data yang sudah tersimpan. Untuk mengimpor SQL lewat phpMyAdmin, gunakan `database/schema.sql`, lalu jalankan `setup.php --demo` untuk membuat akun dan data contoh.
5. Buka [http://127.0.0.1:8000](http://127.0.0.1:8000). Dokumentasikan hasil uji di lingkungan yang Ketua pakai saat asesmen. Jika menggunakan Apache, arahkan document root ke direktori `public`.

| Peran | Akun demo |
| --- | --- |
| Staf | `staf@perpus.test` |
| Mahasiswa | `mahasiswa@perpus.test` |
| Dosen | `dosen@perpus.test` |

Kata sandi akun demo adalah `DemoPerpus!2026`. Opsi `--demo` untuk data fiktif lokal. Jika menyiapkan basis data kosong tanpa opsi demo, kata sandi staf acak tampil sekali di terminal.

## Urutan demonstrasi

1. Masuk sebagai staf. Dari **Katalog buku**, tambah dan ubah buku uji. Dari **Anggota**, tunjukkan nama, alamat, telepon, dan pengubahan data. Gunakan buku atau anggota terpisah yang belum punya transaksi untuk contoh hapus master.
2. Buka buku **Algoritma dan Struktur Data** yang berisi satu eksemplar pada basis data demo baru. Klik **Pinjam**, pilih ID **Rani Pratama**, dan simpan. Pada katalog, stok berubah dari satu ke nol.
3. Coba simpan pinjaman lain dengan ID buku yang sama. Aplikasi menolak karena stok habis. Di **Transaksi**, buka **Ubah / hapus** dan ubah jatuh tempo. Pengubahan tanggal tidak mengubah stok.
4. Klik **Catat kembali** pada transaksi aktif. Setelah pengembalian, stok kembali menjadi satu. Untuk demo hapus transaksi aktif, buat pinjaman uji kedua, kemudian hapus setelah mencentang konfirmasi. Stok bertambah satu. Hapus transaksi yang sudah kembali tidak mengubah stok.
5. Dari phpMyAdmin atau klien MySQL, jalankan `database/diagnostik.sql`. Kueri terakhir menampilkan buku yang stoknya tidak cocok dengan jumlah transaksi aktif. Hasil yang diharapkan adalah nol baris.

## Struktur kode

| Berkas | Fungsi |
| --- | --- |
| `database/schema.sql` | DDL basis data, tiga tabel `buku`, `anggota`, dan `transaksi`. |
| `database/diagnostik.sql` | Cek versi, jumlah tabel, hasil JOIN, dan konsistensi stok. |
| `setup.php` | Buat tabel dan data demo dalam satu unit transaksi untuk data contoh. |
| `public/index.php` | Titik masuk, sesi, autentikasi, dan pemeriksaan rute. |
| `app/database.php` | Koneksi PDO, prepared statement, commit, rollback, dan coba ulang jika terjadi konflik penguncian. |
| `app/actions.php` | Penanganan formulir CRUD, validasi data, dan otorisasi staf. |
| `app/library.php` | Operasi buku, anggota, pinjam, ubah, kembali, dan hapus transaksi. |
| `app/pages.php` dan `app/views.php` | Pembacaan data dan tampilan menu berbasis peran. |

Pada transaksi, staf dapat mengoreksi tanggal pinjam dan jatuh tempo serta mencatat pengembalian. Relasi buku dan anggota tetap melekat pada transaksi. Jika salah memilih buku atau anggota, hapus transaksi yang keliru dan buat transaksi baru. Staf perlu mengonfirmasi penghapusan. MySQL menolak penghapusan master yang masih dirujuk oleh transaksi.

Lihat `HASIL_UJI.txt` untuk keluaran uji dan catatan perbaikan pemasangan data demo pada pengembangan awal serta uji skema tiga tabel.

## Memeriksa masalah instalasi

- Jika muncul `could not find driver`, periksa ekstensi `pdo_mysql` dengan `php -m`.
- Untuk `Connection refused`, pastikan layanan basis data aktif dan port pada konfigurasi sesuai.
- Untuk `Access denied`, periksa nama dan kata sandi akun basis data serta izin pada skema.
- Untuk `Unknown database` atau tabel kosong, ulangi penyiapan dengan nama dan akun basis data yang sesuai.
