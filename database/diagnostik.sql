-- Jalankan terhadap basis data hasil instalasi.
USE perpustakaan;
SELECT VERSION() AS versi_server, DATABASE() AS basis_data;
SELECT TABLE_NAME AS tabel
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = DATABASE() AND TABLE_TYPE = 'BASE TABLE'
ORDER BY TABLE_NAME;

-- Contoh baca buku dan anggota dari transaksi dengan JOIN.
SELECT t.id_transaksi, b.judul, a.nama, t.tanggal_pinjam, t.tanggal_kembali, t.status
FROM transaksi t
JOIN buku b ON b.id_buku = t.id_buku
JOIN anggota a ON a.id_anggota = t.id_anggota
ORDER BY t.id_transaksi DESC LIMIT 15;

-- Hasil yang diharapkan: 0 baris buku dengan selisih stok.
SELECT b.id_buku, b.judul, b.stok_total, b.stok, COUNT(t.id_transaksi) AS pinjaman_aktif
FROM buku b
LEFT JOIN transaksi t ON t.id_buku = b.id_buku AND t.status = 'DIPINJAM'
GROUP BY b.id_buku, b.judul, b.stok_total, b.stok
HAVING b.stok + COUNT(t.id_transaksi) <> b.stok_total;
