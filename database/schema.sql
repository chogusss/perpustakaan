CREATE DATABASE IF NOT EXISTS perpustakaan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE perpustakaan;

CREATE TABLE IF NOT EXISTS buku (
    id_buku BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(200) NOT NULL,
    penulis VARCHAR(150) NOT NULL,
    tahun_terbit SMALLINT UNSIGNED NOT NULL,
    stok_total INT UNSIGNED NOT NULL,
    stok INT UNSIGNED NOT NULL,
    CONSTRAINT ck_buku_stok CHECK (stok <= stok_total),
    INDEX ix_buku_judul (judul, id_buku),
    INDEX ix_buku_penulis (penulis)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS anggota (
    id_anggota BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(150) NOT NULL,
    alamat VARCHAR(255) NOT NULL,
    telepon VARCHAR(25) NOT NULL,
    nomor_identitas VARCHAR(40) NOT NULL,
    email VARCHAR(191) NOT NULL,
    sandi_hash VARCHAR(255) NOT NULL,
    peran ENUM('STAF','MAHASISWA','DOSEN') NOT NULL,
    aktif TINYINT(1) NOT NULL DEFAULT 1,
    CONSTRAINT uq_anggota_identitas UNIQUE (nomor_identitas),
    CONSTRAINT uq_anggota_email UNIQUE (email),
    CONSTRAINT ck_anggota_aktif CHECK (aktif IN (0,1)),
    INDEX ix_anggota_nama (nama, id_anggota)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS transaksi (
    id_transaksi BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_buku BIGINT UNSIGNED NOT NULL,
    id_anggota BIGINT UNSIGNED NOT NULL,
    tanggal_pinjam DATE NOT NULL,
    tanggal_jatuh_tempo DATE NOT NULL,
    tanggal_kembali DATE NULL,
    status ENUM('DIPINJAM','KEMBALI') NOT NULL DEFAULT 'DIPINJAM',
    kunci_permintaan CHAR(36) NOT NULL,
    CONSTRAINT uq_transaksi_permintaan UNIQUE (kunci_permintaan),
    CONSTRAINT fk_transaksi_buku FOREIGN KEY (id_buku) REFERENCES buku (id_buku) ON DELETE RESTRICT,
    CONSTRAINT fk_transaksi_anggota FOREIGN KEY (id_anggota) REFERENCES anggota (id_anggota) ON DELETE RESTRICT,
    CONSTRAINT ck_transaksi_tempo CHECK (tanggal_jatuh_tempo >= tanggal_pinjam),
    CONSTRAINT ck_transaksi_kembali CHECK (
        (status = 'DIPINJAM' AND tanggal_kembali IS NULL) OR
        (status = 'KEMBALI' AND tanggal_kembali IS NOT NULL AND tanggal_kembali >= tanggal_pinjam)
    ),
    INDEX ix_transaksi_buku_status (id_buku, status),
    INDEX ix_transaksi_anggota (id_anggota, tanggal_pinjam, id_transaksi),
    INDEX ix_transaksi_status (status, tanggal_jatuh_tempo, id_transaksi)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
