/* ==========================================================================
   PERPUSTAKAAN UNIVERSITAS PAMULANG (UNPAM) — ADMIN DASHBOARD CONTROLLER
   Modular client-side prototype ready to connect to PHP + MySQL endpoints.
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. LUCIDE SVG ICON REGISTRY (Self-contained, zero external dependencies)
  // ------------------------------------------------------------------------
  const ICONS = {
    'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'user-check': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    'tags': '<path d="M9 5H2v7l6.29 6.29c.94.94 2.48.94 3.42 0l3.58-3.58c.94-.94.94-2.48 0-3.42L9 5Z"/><path d="M6 9.01V9"/><path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'book-check': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="m9 9.5 2 2 4-4"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'calendar-plus': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M10 16h4"/><path d="M12 14v4"/>',
    'history': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    'library': '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    'feather': '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/><line x1="17.5" x2="9" y1="15" y2="15"/>',
    'boxes': '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85"/><path d="m7 16.5 5-3"/><path d="M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5-5-3"/><path d="m17 16.5 4.74-2.85"/><path d="M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/><path d="M12 8 7.26 5.15"/><path d="m12 8 4.74-2.85"/><path d="M12 13.5V8"/>',
    'banknote': '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    'package-plus': '<path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/>',
    'bar-chart-3': '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    'help-circle': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'clock-alert': '<path d="M12 6v6l4 2"/><path d="M16 21.16a10 10 0 1 1 5-13.51"/><path d="M20 12v4"/><path d="M20 20h.01"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'edit-2': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'check': '<polyline points="20 6 9 17 4 12"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'file-spreadsheet': '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h2"/><path d="M8 17h2"/><path d="M14 13h2"/><path d="M14 17h2"/>',
    'printer': '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-down-right': '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
    'calendar': '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
  };

  function icon(name, cls = '') {
    const body = ICONS[name] || ICONS['book-open'];
    return `<svg class="nav-icon ${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('.icon-slot[data-icon]').forEach((slot) => {
      const name = slot.getAttribute('data-icon');
      slot.innerHTML = icon(name);
    });
    if (typeof enhanceResponsiveTables === 'function') {
      enhanceResponsiveTables(root);
    }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
  }

  function formatNumber(num) {
    return Number(num || 0).toLocaleString('id-ID');
  }

  // ------------------------------------------------------------------------
  // 2. REALISTIC DUMMY STORE (UNPAM LIBRARY DATASET)
  // ------------------------------------------------------------------------
  const STORE = {
    currentRole: sessionStorage.getItem('unpam_role') || 'admin',
    currentMemberNim: '221011400412',
    currentPage: 'dashboard',
    chartPeriod: 'bulanan',
    reportTab: 'peminjaman',
    pagination: { katalog: 1, anggota: 1, riwayat: 1 },
    filters: {
      katalogSearch: '',
      katalogKategori: '',
      katalogStatus: '',
      anggotaSearch: '',
      anggotaFakultas: '',
      anggotaStatus: '',
      riwayatSearch: '',
      riwayatStatus: ''
    },
    settings: {
      namaInstansi: 'Perpustakaan Universitas Pamulang (UNPAM)',
      tahunAkademik: '2026/2027 Ganjil',
      lamaPinjamHari: 7,
      dendaPerHari: 2000,
      maksBuku: 3,
      jamOperasional: 'Senin - Sabtu · 08.00 - 20.00 WIB'
    },
    categories: [
      { id: 1, kode: 'TI', nama: 'Teknik Informatika', deskripsi: 'Algoritma, basis data, AI, jaringan komputer, dan rekayasa perangkat lunak.', koleksi: 5890, warna: '#14532D' },
      { id: 2, kode: 'MNJ', nama: 'Manajemen', deskripsi: 'Manajemen strategis, SDM, pemasaran, operasional, dan kewirausahaan.', koleksi: 4050, warna: '#16A34A' },
      { id: 3, kode: 'AKT', nama: 'Akuntansi', deskripsi: 'Akuntansi keuangan, audit, perpajakan, dan sistem informasi akuntansi.', koleksi: 2950, warna: '#22C55E' },
      { id: 4, kode: 'HKM', nama: 'Hukum', deskripsi: 'Hukum pidana, perdata, tata negara, dan hukum bisnis Indonesia.', koleksi: 2580, warna: '#D4AF37' },
      { id: 5, kode: 'PND', nama: 'Pendidikan', deskripsi: 'Pedagogik, kurikulum, PPKn, dan metodologi pengajaran.', koleksi: 1840, warna: '#0F766E' },
      { id: 6, kode: 'LIN', nama: 'Lainnya', deskripsi: 'Referensi umum, ensiklopedia, metodologi penelitian, dan karya ilmiah.', koleksi: 1110, warna: '#94A3B8' }
    ],
    racks: [
      { id: 1, kode: 'RAK-A01', lokasi: 'Lantai 1 · Zona A (Sayap Timur)', kategori: 'Teknik Informatika', kapasitas: 1200, terisi: 980 },
      { id: 2, kode: 'RAK-A02', lokasi: 'Lantai 1 · Zona B (Sayap Barat)', kategori: 'Teknik Informatika', kapasitas: 1000, terisi: 845 },
      { id: 3, kode: 'RAK-B01', lokasi: 'Lantai 2 · Zona A (Ekonomi)', kategori: 'Manajemen', kapasitas: 1400, terisi: 1120 },
      { id: 4, kode: 'RAK-B03', lokasi: 'Lantai 2 · Zona B (Ekonomi)', kategori: 'Akuntansi', kapasitas: 1100, terisi: 870 },
      { id: 5, kode: 'RAK-C01', lokasi: 'Lantai 3 · Zona A (Hukum)', kategori: 'Hukum', kapasitas: 950, terisi: 710 },
      { id: 6, kode: 'RAK-C04', lokasi: 'Lantai 3 · Zona C (Referensi)', kategori: 'Pendidikan & Umum', kapasitas: 900, terisi: 620 }
    ],
    books: [
      { id: 1, kode: 'BK-TI-001', isbn: '978-602-444-112-8', judul: 'Algoritma & Struktur Data Modern', penulis: 'Dr. Dewi Lestari, M.Kom.', penerbit: 'UNPAM Press', tahun: 2025, kategori: 'Teknik Informatika', rak: 'RAK-A01', stokTotal: 14, stokTersedia: 9, rusak: 0, hilang: 0, dipinjamCount: 148, coverColor: '#14532D', coverImage: 'assets/covers/bk-ti-001.svg' },
      { id: 2, kode: 'BK-TI-014', isbn: '978-623-118-045-1', judul: 'Basis Data Relasional & SQL Lanjut', penulis: 'Arif Hidayat, M.T.', penerbit: 'Informatika Bandung', tahun: 2024, kategori: 'Teknik Informatika', rak: 'RAK-A01', stokTotal: 10, stokTersedia: 4, rusak: 1, hilang: 0, dipinjamCount: 132, coverColor: '#166534', coverImage: 'assets/covers/bk-ti-014.svg' },
      { id: 3, kode: 'BK-MNJ-008', isbn: '978-602-881-209-4', judul: 'Manajemen Strategis Perusahaan Digital', penulis: 'Prof. Ahmad Fauzi, Ph.D.', penerbit: 'Salemba Empat', tahun: 2025, kategori: 'Manajemen', rak: 'RAK-B01', stokTotal: 12, stokTersedia: 8, rusak: 0, hilang: 0, dipinjamCount: 119, coverColor: '#15803D', coverImage: 'assets/covers/bk-mnj-008.svg' },
      { id: 4, kode: 'BK-AKT-021', isbn: '978-602-774-903-2', judul: 'Pengantar Akuntansi Keuangan PSAK', penulis: 'Ratna Sari Dewi, S.E., M.Ak.', penerbit: 'Erlangga', tahun: 2024, kategori: 'Akuntansi', rak: 'RAK-B03', stokTotal: 9, stokTersedia: 2, rusak: 0, hilang: 0, dipinjamCount: 104, coverColor: '#0F766E', coverImage: 'assets/covers/bk-akt-021.svg' },
      { id: 5, kode: 'BK-HKM-011', isbn: '978-623-004-518-7', judul: 'Hukum Bisnis & Etika Korporasi', penulis: 'Dr. Bambang Sutrisno, S.H., M.H.', penerbit: 'Rajawali Pers', tahun: 2023, kategori: 'Hukum', rak: 'RAK-C01', stokTotal: 8, stokTersedia: 5, rusak: 0, hilang: 0, dipinjamCount: 87, coverColor: '#856404', coverImage: 'assets/covers/bk-hkm-011.svg' },
      { id: 6, kode: 'BK-TI-029', isbn: '978-623-221-776-5', judul: 'Kecerdasan Buatan & Machine Learning', penulis: 'Nadia Pertiwi, M.Kom.', penerbit: 'Andi Publisher', tahun: 2026, kategori: 'Teknik Informatika', rak: 'RAK-A02', stokTotal: 7, stokTersedia: 0, rusak: 0, hilang: 0, dipinjamCount: 165, coverColor: '#1E3A2F', coverImage: 'assets/covers/bk-ti-029.svg' },
      { id: 7, kode: 'BK-PND-005', isbn: '978-602-331-410-9', judul: 'Metodologi Penelitian Pendidikan', penulis: 'Dr. Siti Rahmawati, M.Pd.', penerbit: 'UNPAM Press', tahun: 2024, kategori: 'Pendidikan', rak: 'RAK-C04', stokTotal: 11, stokTersedia: 7, rusak: 0, hilang: 0, dipinjamCount: 74, coverColor: '#16A34A', coverImage: 'assets/covers/bk-pnd-005.svg' },
      { id: 8, kode: 'BK-TI-042', isbn: '978-623-552-180-3', judul: 'Arsitektur Pemrograman Web PHP & MySQL', penulis: 'Rizki Pratama, M.Kom.', penerbit: 'UNPAM Press', tahun: 2026, kategori: 'Teknik Informatika', rak: 'RAK-A02', stokTotal: 15, stokTersedia: 11, rusak: 0, hilang: 0, dipinjamCount: 96, coverColor: '#14532D', coverImage: 'assets/covers/bk-ti-042.svg' },
      { id: 9, kode: 'BK-MNJ-019', isbn: '978-602-991-642-0', judul: 'Manajemen Sumber Daya Manusia Terapan', penulis: 'H. Dedi Kurniawan, M.M.', penerbit: 'Kencana', tahun: 2023, kategori: 'Manajemen', rak: 'RAK-B01', stokTotal: 6, stokTersedia: 2, rusak: 1, hilang: 0, dipinjamCount: 68, coverColor: '#047857', coverImage: 'assets/covers/bk-mnj-019.svg' },
      { id: 10, kode: 'BK-LIN-003', isbn: '978-602-119-884-6', judul: 'Panduan Penulisan Tugas Akhir & Skripsi', penulis: 'Tim Penyusun LPPM UNPAM', penerbit: 'UNPAM Press', tahun: 2025, kategori: 'Lainnya', rak: 'RAK-C04', stokTotal: 20, stokTersedia: 16, rusak: 0, hilang: 0, dipinjamCount: 141, coverColor: '#334155', coverImage: 'assets/covers/bk-lin-003.svg' }
    ],
    members: [
      { id: 1, nim: '221011400412', nama: 'Rani Pratama', prodi: 'Teknik Informatika', fakultas: 'Ilmu Komputer', email: 'rani.pratama@student.unpam.ac.id', telepon: '0812-8834-1001', peran: 'Mahasiswa', status: 'Aktif', bergabung: '2022-09-01' },
      { id: 2, nim: '211011400891', nama: 'Bagas Saputra', prodi: 'Teknik Informatika', fakultas: 'Ilmu Komputer', email: 'bagas.saputra@student.unpam.ac.id', telepon: '0813-7721-2045', peran: 'Mahasiswa', status: 'Aktif', bergabung: '2021-09-02' },
      { id: 3, nim: '231010500118', nama: 'Salsabila Putri', prodi: 'Manajemen', fakultas: 'Ekonomi & Bisnis', email: 'salsabila.p@student.unpam.ac.id', telepon: '0857-1190-3321', peran: 'Mahasiswa', status: 'Aktif', bergabung: '2023-09-01' },
      { id: 4, nim: '221011200304', nama: 'Muhammad Fajar', prodi: 'Akuntansi', fakultas: 'Ekonomi & Bisnis', email: 'm.fajar@student.unpam.ac.id', telepon: '0819-4402-8812', peran: 'Mahasiswa', status: 'Aktif', bergabung: '2022-09-01' },
      { id: 5, nim: '211010200557', nama: 'Nadia Kusuma', prodi: 'Ilmu Hukum', fakultas: 'Hukum', email: 'nadia.kusuma@student.unpam.ac.id', telepon: '0812-9001-4478', peran: 'Mahasiswa', status: 'Aktif', bergabung: '2021-09-03' },
      { id: 6, nim: '0418088902', nama: 'Aditya Hakim, M.Kom.', prodi: 'Teknik Informatika', fakultas: 'Ilmu Komputer', email: 'aditya.hakim@unpam.ac.id', telepon: '0811-2233-4455', peran: 'Dosen', status: 'Aktif', bergabung: '2020-02-10' },
      { id: 7, nim: '231011500229', nama: 'Dimas Anggara', prodi: 'Pendidikan Ekonomi', fakultas: 'Keguruan & Ilmu Pendidikan', email: 'dimas.anggara@student.unpam.ac.id', telepon: '0856-8871-9023', peran: 'Mahasiswa', status: 'Aktif', bergabung: '2023-09-01' },
      { id: 8, nim: '201011400998', nama: 'Kevin Ramadhan', prodi: 'Teknik Informatika', fakultas: 'Ilmu Komputer', email: 'kevin.ramadhan@student.unpam.ac.id', telepon: '0812-6654-3319', peran: 'Mahasiswa', status: 'Nonaktif', bergabung: '2020-09-01' }
    ],
    loans: [
      { id: 'TRX-2026-1050', memberId: 1, nama: 'Rani Pratama', nim: '221011400412', bookId: 1, judul: 'Algoritma & Struktur Data Modern', tglPinjam: '2026-11-30', jatuhTempo: '2026-12-07', tglKembali: null, status: 'Dipinjam' },
      { id: 'TRX-2026-1049', memberId: 2, nama: 'Bagas Saputra', nim: '211011400891', bookId: 6, judul: 'Kecerdasan Buatan & Machine Learning', tglPinjam: '2026-11-20', jatuhTempo: '2026-11-27', tglKembali: null, status: 'Terlambat' },
      { id: 'TRX-2026-1048', memberId: 3, nama: 'Salsabila Putri', nim: '231010500118', bookId: 3, judul: 'Manajemen Strategis Perusahaan Digital', tglPinjam: '2026-12-03', jatuhTempo: '2026-12-10', tglKembali: null, status: 'Menunggu Persetujuan' },
      { id: 'TRX-2026-1047', memberId: 4, nama: 'Muhammad Fajar', nim: '221011200304', bookId: 4, judul: 'Pengantar Akuntansi Keuangan PSAK', tglPinjam: '2026-11-21', jatuhTempo: '2026-11-28', tglKembali: null, status: 'Terlambat' },
      { id: 'TRX-2026-1046', memberId: 5, nama: 'Nadia Kusuma', nim: '211010200557', bookId: 5, judul: 'Hukum Bisnis & Etika Korporasi', tglPinjam: '2026-11-24', jatuhTempo: '2026-12-01', tglKembali: '2026-12-01', status: 'Dikembalikan' },
      { id: 'TRX-2026-1045', memberId: 6, nama: 'Aditya Hakim, M.Kom.', nim: '0418088902', bookId: 2, judul: 'Basis Data Relasional & SQL Lanjut', tglPinjam: '2026-11-29', jatuhTempo: '2026-12-06', tglKembali: null, status: 'Dipinjam' },
      { id: 'TRX-2026-1044', memberId: 7, nama: 'Dimas Anggara', nim: '231011500229', bookId: 7, judul: 'Metodologi Penelitian Pendidikan', tglPinjam: '2026-11-22', jatuhTempo: '2026-11-29', tglKembali: '2026-11-28', status: 'Dikembalikan' },
      { id: 'TRX-2026-1043', memberId: 1, nama: 'Rani Pratama', nim: '221011400412', bookId: 8, judul: 'Arsitektur Pemrograman Web PHP & MySQL', tglPinjam: '2026-11-18', jatuhTempo: '2026-11-25', tglKembali: '2026-11-25', status: 'Dikembalikan' }
    ],
    staff: [
      { id: 1, nip: 'STF-UNPAM-01', nama: 'Hendra Wijaya, M.Kom.', jabatan: 'Kepala Perpustakaan', unit: 'Kampus Viktor', shift: 'Pagi (08.00 - 16.00)', status: 'Aktif' },
      { id: 2, nip: 'STF-UNPAM-02', nama: 'Maya Indah Sari, S.IIP.', jabatan: 'Pustakawan Sirkulasi', unit: 'Kampus Pusat', shift: 'Pagi (08.00 - 16.00)', status: 'Aktif' },
      { id: 3, nip: 'STF-UNPAM-03', nama: 'Rendra Pratama, S.Kom.', jabatan: 'Staf Katalogisasi & IT', unit: 'Kampus Viktor', shift: 'Siang (12.00 - 20.00)', status: 'Aktif' },
      { id: 4, nip: 'STF-UNPAM-04', nama: 'Lestari Wulandari, S.Pd.', jabatan: 'Pustakawan Referensi', unit: 'Kampus Witana Harja', shift: 'Pagi (08.00 - 16.00)', status: 'Aktif' }
    ],
    reservations: [
      { id: 'RSV-2026-081', nama: 'Salsabila Putri', nim: '231010500118', judul: 'Manajemen Strategis Perusahaan Digital', kode: 'BK-MNJ-008', tanggal: '2026-12-03', status: 'Menunggu' },
      { id: 'RSV-2026-080', nama: 'Bagas Saputra', nim: '211011400891', judul: 'Arsitektur Pemrograman Web PHP & MySQL', kode: 'BK-TI-042', tanggal: '2026-12-03', status: 'Menunggu' },
      { id: 'RSV-2026-079', nama: 'Nadia Kusuma', nim: '211010200557', judul: 'Hukum Bisnis & Etika Korporasi', kode: 'BK-HKM-011', tanggal: '2026-12-02', status: 'Siap Diambil' },
      { id: 'RSV-2026-078', nama: 'Dimas Anggara', nim: '231011500229', judul: 'Panduan Penulisan Tugas Akhir & Skripsi', kode: 'BK-LIN-003', tanggal: '2026-12-01', status: 'Menunggu' }
    ],
    fines: [
      { id: 'DND-2026-019', trxId: 'TRX-2026-1049', nama: 'Bagas Saputra', nim: '211011400891', buku: 'Kecerdasan Buatan & Machine Learning', terlambatHari: 6, total: 12000, status: 'Belum Lunas' },
      { id: 'DND-2026-018', trxId: 'TRX-2026-1047', nama: 'Muhammad Fajar', nim: '221011200304', buku: 'Pengantar Akuntansi Keuangan PSAK', terlambatHari: 5, total: 10000, status: 'Belum Lunas' },
      { id: 'DND-2026-017', trxId: 'TRX-2026-1041', nama: 'Kevin Ramadhan', nim: '201011400998', buku: 'Basis Data Relasional & SQL Lanjut', terlambatHari: 3, total: 6000, status: 'Lunas' }
    ],
    procurements: [
      { id: 'PGD-2026-011', judul: 'Deep Learning untuk Pemula', penerbit: 'UNPAM Press', qty: 25, estimasi: 3125000, pemohon: 'Prodi Teknik Informatika', status: 'Disetujui' },
      { id: 'PGD-2026-012', judul: 'Audit Sistem Informasi Modern', penerbit: 'Salemba Empat', qty: 15, estimasi: 2400000, pemohon: 'Prodi Akuntansi', status: 'Proses Pengadaan' },
      { id: 'PGD-2026-013', judul: 'Hukum Siber & Perlindungan Data Pribadi', penerbit: 'Rajawali Pers', qty: 12, estimasi: 1860000, pemohon: 'Fakultas Hukum', status: 'Menunggu Verifikasi' }
    ],
    activities: [
      { type: 'loan', title: 'Transaksi Peminjaman Baru', desc: 'Rani Pratama (221011400412) meminjam "Algoritma & Struktur Data Modern"', time: '10 menit yang lalu' },
      { type: 'book', title: 'Menambahkan Buku Baru', desc: 'Admin menambahkan 15 eksemplar "Arsitektur Pemrograman Web PHP & MySQL"', time: '42 menit yang lalu' },
      { type: 'return', title: 'Memproses Pengembalian', desc: 'Maya Indah memproses pengembalian #TRX-2026-1046 dari Nadia Kusuma', time: '2 jam yang lalu' },
      { type: 'member', title: 'Memperbarui Data Anggota', desc: 'Data Program Studi & kontak untuk Salsabila Putri telah diperbarui', time: '4 jam yang lalu' },
      { type: 'stock', title: 'Memperbarui Stok Buku', desc: 'Audit stok RAK-A01: "Basis Data Relasional" disesuaikan menjadi 10 eksemplar', time: 'Kemarin, 16:40 WIB' }
    ],
    notifications: [
      { id: 1, title: '2 Buku Melewati Batas Pengembalian', desc: 'TRX-2026-1049 & TRX-2026-1047 memerlukan tindak lanjut denda.', time: '5 mnt lalu', unread: true, kind: 'danger' },
      { id: 2, title: 'Permintaan Reservasi Baru', desc: 'Salsabila Putri mengajukan reservasi buku BK-MNJ-008.', time: '22 mnt lalu', unread: true, kind: 'gold' },
      { id: 3, title: 'Stok Buku Habis', desc: 'Koleksi "Kecerdasan Buatan & Machine Learning" tersisa 0 eksemplar.', time: '1 jam lalu', unread: true, kind: 'warning' },
      { id: 4, title: 'Sinkronisasi Basis Data Berhasil', desc: 'Backup harian perpustakaan UNPAM berjalan normal.', time: '3 jam lalu', unread: true, kind: 'success' }
    ]
  };

  // Chart series datasets for Line Chart filter
  const LINE_SERIES = {
    harian: {
      labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
      pinjam: [142, 168, 155, 194, 178, 124, 62],
      kembali: [128, 150, 149, 172, 165, 118, 54]
    },
    mingguan: {
      labels: ['Mg 1', 'Mg 2', 'Mg 3', 'Mg 4', 'Mg 5', 'Mg 6', 'Mg 7'],
      pinjam: [620, 740, 695, 830, 790, 865, 912],
      kembali: [580, 690, 675, 780, 755, 820, 845]
    },
    bulanan: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
      pinjam: [1840, 2120, 2450, 2280, 2690, 2340, 1980, 2560, 3120, 3480, 3290, 2890],
      kembali: [1720, 1980, 2310, 2190, 2540, 2290, 1890, 2410, 2940, 3310, 3140, 2760]
    },
    tahunan: {
      labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
      pinjam: [16400, 19850, 23400, 27120, 30450, 31040],
      kembali: [15900, 19200, 22890, 26500, 29780, 29550]
    }
  };

  const MONTHLY_ACTIVITY = [
    { label: 'Jan', val: 3560 },
    { label: 'Feb', val: 4100 },
    { label: 'Mar', val: 4760 },
    { label: 'Apr', val: 4470 },
    { label: 'Mei', val: 5230 },
    { label: 'Jun', val: 4630 },
    { label: 'Jul', val: 3870 },
    { label: 'Agu', val: 4970 },
    { label: 'Sep', val: 6060 },
    { label: 'Okt', val: 6790 },
    { label: 'Nov', val: 6430 },
    { label: 'Des', val: 5650 }
  ];

  // Page Metadata for Breadcrumbs & Titles
  const PAGE_META = {
    'dashboard': { group: 'Main Menu', label: 'Dashboard', title: 'Dashboard Overview' },
    'petugas-home': { group: 'Layanan Sirkulasi', label: 'Dashboard Petugas', title: 'Dashboard Operasional Petugas' },
    'member-home': { group: 'Portal Anggota', label: 'Beranda Anggota', title: 'Portal Mahasiswa Perpustakaan UNPAM' },
    'riwayat-saya': { group: 'Portal Anggota', label: 'Peminjaman Saya', title: 'Daftar Peminjaman & Riwayat Saya' },
    'reservasi-saya': { group: 'Portal Anggota', label: 'Reservasi Saya', title: 'Reservasi Buku Saya' },
    'denda-saya': { group: 'Portal Anggota', label: 'Kartu & Denda', title: 'Kartu Anggota Digital & Status Denda' },
    'katalog': { group: 'Main Menu', label: 'Katalog Buku', title: 'Katalog & Manajemen Buku' },
    'katalog-digital': { group: 'Main Menu', label: 'Referensi & Skripsi', title: 'Koleksi Referensi & Skripsi' },
    'anggota': { group: 'Main Menu', label: 'Data Anggota', title: 'Manajemen Data Anggota' },
    'petugas': { group: 'Main Menu', label: 'Data Petugas', title: 'Data Petugas Perpustakaan' },
    'kategori': { group: 'Main Menu', label: 'Data Kategori Buku', title: 'Manajemen Kategori Buku' },
    'rak': { group: 'Main Menu', label: 'Data Rak dan Lokasi', title: 'Data Rak dan Lokasi Koleksi' },
    'peminjaman': { group: 'Transaksi Perpustakaan', label: 'Peminjaman Buku', title: 'Transaksi Peminjaman Buku' },
    'pengembalian': { group: 'Transaksi Perpustakaan', label: 'Pengembalian Buku', title: 'Transaksi Pengembalian Buku' },
    'perpanjangan': { group: 'Transaksi Perpustakaan', label: 'Perpanjangan Peminjaman', title: 'Perpanjangan Masa Pinjam' },
    'riwayat': { group: 'Transaksi Perpustakaan', label: 'Riwayat Transaksi', title: 'Riwayat Seluruh Transaksi' },
    'reservasi': { group: 'Transaksi Perpustakaan', label: 'Reservasi Buku', title: 'Antrean Reservasi Buku' },
    'manajemen-koleksi': { group: 'Library Management', label: 'Manajemen Koleksi Buku', title: 'Manajemen Koleksi Buku' },
    'penerbit-penulis': { group: 'Library Management', label: 'Penerbit dan Penulis', title: 'Direktori Penerbit & Penulis' },
    'stok-inventaris': { group: 'Library Management', label: 'Stok dan Inventaris', title: 'Kontrol Stok & Inventaris' },
    'denda': { group: 'Library Management', label: 'Denda Keterlambatan', title: 'Manajemen Denda Keterlambatan' },
    'pengadaan': { group: 'Library Management', label: 'Pengadaan Buku', title: 'Usulan & Pengadaan Buku' },
    'laporan-peminjaman': { group: 'Reports & Settings', label: 'Laporan Peminjaman', title: 'Laporan Perpustakaan UNPAM' },
    'laporan-pengembalian': { group: 'Reports & Settings', label: 'Laporan Pengembalian', title: 'Laporan Perpustakaan UNPAM' },
    'laporan-koleksi': { group: 'Reports & Settings', label: 'Laporan Koleksi Buku', title: 'Laporan Perpustakaan UNPAM' },
    'laporan-anggota': { group: 'Reports & Settings', label: 'Laporan Anggota', title: 'Laporan Perpustakaan UNPAM' },
    'pengguna': { group: 'Reports & Settings', label: 'Manajemen Pengguna', title: 'Manajemen Hak Akses Pengguna' },
    'pengaturan': { group: 'Reports & Settings', label: 'Pengaturan Sistem', title: 'Pengaturan Sistem Perpustakaan' }
  };

  // Role Configurations (Distinct Sidebar Menus, Permissions & Profiles)
  const ROLE_CONFIG = {
    admin: {
      badgeText: 'Mode: Administrator',
      badgeClass: 'role-admin',
      name: 'Hendra Wijaya, M.Kom.',
      short: 'Hendra Wijaya',
      roleLabel: 'Super Administrator',
      unit: 'Administrator · Kampus Viktor',
      email: 'admin.perpus@unpam.ac.id',
      initials: 'HW',
      landing: 'dashboard',
      searchPlaceholder: 'Cari judul buku, NIM, ISBN, atau ID transaksi...',
      allowedPages: null, // All admin pages allowed
      canAddBook: true,
      canEditBook: true,
      canDelete: true,
      showAdminMenu: true,
      menus: [
        {
          title: 'MAIN MENU',
          items: [
            { nav: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard' },
            {
              nav: 'katalog', icon: 'book-open', label: 'Katalog Buku', subId: 'sub-katalog',
              subs: [
                { nav: 'katalog', label: 'Semua Koleksi Buku' },
                { action: 'modal-add-book', label: '+ Tambah Buku Baru' },
                { nav: 'katalog-digital', label: 'Koleksi Referensi & Skripsi' }
              ]
            },
            { nav: 'anggota', icon: 'users', label: 'Data Anggota' },
            { nav: 'petugas', icon: 'user-check', label: 'Data Petugas' },
            { nav: 'kategori', icon: 'tags', label: 'Data Kategori Buku' },
            { nav: 'rak', icon: 'map-pin', label: 'Data Rak dan Lokasi' }
          ]
        },
        {
          title: 'TRANSAKSI PERPUSTAKAAN',
          items: [
            { nav: 'peminjaman', icon: 'book-check', label: 'Peminjaman Buku' },
            { nav: 'pengembalian', icon: 'rotate-ccw', label: 'Pengembalian Buku' },
            { nav: 'perpanjangan', icon: 'calendar-plus', label: 'Perpanjangan Peminjaman' },
            { nav: 'riwayat', icon: 'history', label: 'Riwayat Transaksi' },
            { nav: 'reservasi', icon: 'bookmark', label: 'Reservasi Buku', badge: true }
          ]
        },
        {
          title: 'LIBRARY MANAGEMENT',
          items: [
            { nav: 'manajemen-koleksi', icon: 'library', label: 'Manajemen Koleksi Buku' },
            { nav: 'penerbit-penulis', icon: 'feather', label: 'Penerbit dan Penulis' },
            { nav: 'stok-inventaris', icon: 'boxes', label: 'Stok dan Inventaris' },
            { nav: 'denda', icon: 'banknote', label: 'Denda Keterlambatan' },
            { nav: 'pengadaan', icon: 'package-plus', label: 'Pengadaan Buku' }
          ]
        },
        {
          title: 'REPORTS & SETTINGS',
          items: [
            {
              nav: 'laporan-peminjaman', icon: 'bar-chart-3', label: 'Laporan Perpustakaan', subId: 'sub-laporan',
              subs: [
                { nav: 'laporan-peminjaman', label: 'Laporan Peminjaman' },
                { nav: 'laporan-pengembalian', label: 'Laporan Pengembalian' },
                { nav: 'laporan-koleksi', label: 'Laporan Koleksi Buku' },
                { nav: 'laporan-anggota', label: 'Laporan Anggota' }
              ]
            },
            { nav: 'pengguna', icon: 'shield-check', label: 'Manajemen Pengguna' },
            { nav: 'pengaturan', icon: 'settings', label: 'Pengaturan Sistem' }
          ]
        }
      ]
    },
    petugas: {
      badgeText: 'Mode: Petugas Sirkulasi',
      badgeClass: 'role-petugas',
      name: 'Maya Indah Sari, S.IIP.',
      short: 'Maya Indah Sari',
      roleLabel: 'Petugas Perpustakaan',
      unit: 'Sirkulasi · Kampus Pusat',
      email: 'staf@perpus.test',
      initials: 'MI',
      landing: 'petugas-home',
      searchPlaceholder: 'Cari buku, NIM anggota, atau ID peminjaman...',
      allowedPages: [
        'petugas-home', 'katalog', 'katalog-digital', 'anggota', 'kategori', 'rak',
        'peminjaman', 'pengembalian', 'perpanjangan', 'riwayat', 'reservasi',
        'stok-inventaris', 'denda', 'penerbit-penulis', 'laporan-peminjaman', 'laporan-pengembalian'
      ],
      canAddBook: true,
      canEditBook: true,
      canDelete: false,
      showAdminMenu: false,
      menus: [
        {
          title: 'MEJA SIRKULASI',
          items: [
            { nav: 'petugas-home', icon: 'layout-dashboard', label: 'Dashboard Petugas' },
            { nav: 'peminjaman', icon: 'book-check', label: 'Layani Peminjaman' },
            { nav: 'pengembalian', icon: 'rotate-ccw', label: 'Proses Pengembalian' },
            { nav: 'perpanjangan', icon: 'calendar-plus', label: 'Perpanjangan Pinjam' },
            { nav: 'reservasi', icon: 'bookmark', label: 'Antrean Reservasi', badge: true },
            { nav: 'denda', icon: 'banknote', label: 'Tagihan Denda' },
            { nav: 'riwayat', icon: 'history', label: 'Riwayat Sirkulasi' }
          ]
        },
        {
          title: 'KATALOG & ANGGOTA',
          items: [
            { nav: 'katalog', icon: 'book-open', label: 'Katalog Buku' },
            { nav: 'anggota', icon: 'users', label: 'Data Anggota' },
            { nav: 'kategori', icon: 'tags', label: 'Kategori Buku' },
            { nav: 'rak', icon: 'map-pin', label: 'Rak & Lokasi Buku' },
            { nav: 'stok-inventaris', icon: 'boxes', label: 'Cek Stok Harian' }
          ]
        },
        {
          title: 'LAPORAN SHIFT',
          items: [
            { nav: 'laporan-peminjaman', icon: 'bar-chart-3', label: 'Laporan Peminjaman' },
            { nav: 'laporan-pengembalian', icon: 'file-spreadsheet', label: 'Laporan Pengembalian' }
          ]
        }
      ]
    },
    mahasiswa: {
      badgeText: 'Mode: Portal Mahasiswa',
      badgeClass: 'role-mahasiswa',
      name: 'Rani Pratama',
      short: 'Rani Pratama',
      roleLabel: 'Mahasiswa · T. Informatika',
      unit: 'NIM 221011400412',
      email: 'mahasiswa@perpus.test',
      initials: 'RP',
      landing: 'member-home',
      searchPlaceholder: 'Cari judul buku, penulis, atau kode rak...',
      allowedPages: ['member-home', 'katalog', 'katalog-digital', 'riwayat-saya', 'reservasi-saya', 'denda-saya'],
      canAddBook: false,
      canEditBook: false,
      canDelete: false,
      showAdminMenu: false,
      menus: [
        {
          title: 'PORTAL MAHASISWA',
          items: [
            { nav: 'member-home', icon: 'layout-dashboard', label: 'Beranda Anggota' },
            { nav: 'katalog', icon: 'book-open', label: 'Katalog & Cari Buku' },
            { nav: 'katalog-digital', icon: 'library', label: 'Referensi & Skripsi' },
            { nav: 'riwayat-saya', icon: 'history', label: 'Peminjaman Saya' },
            { nav: 'reservasi-saya', icon: 'bookmark', label: 'Reservasi Saya' },
            { nav: 'denda-saya', icon: 'shield-check', label: 'Kartu Anggota & Denda' }
          ]
        }
      ]
    }
  };

  function getRoleCfg() {
    return ROLE_CONFIG[STORE.currentRole] || ROLE_CONFIG.admin;
  }

  function renderSidebarForRole() {
    const cfg = getRoleCfg();
    const navEl = document.getElementById('sidebarNav');
    if (!navEl) return;
    const pendingRsv = STORE.reservations.filter((r) => r.status === 'Menunggu').length;

    navEl.innerHTML = cfg.menus.map((group) => `
      <div class="nav-group">
        <div class="nav-group-title">${esc(group.title)}</div>
        <ul class="nav-list">
          ${group.items.map((item) => {
            if (item.subs) {
              return `
                <li class="nav-item has-sub">
                  <button class="nav-link" data-toggle-sub="${esc(item.subId)}" data-nav="${esc(item.nav)}" type="button">
                    <span class="icon-slot" data-icon="${esc(item.icon)}"></span>
                    <span class="nav-label">${esc(item.label)}</span>
                    <span class="icon-slot nav-chevron" data-icon="chevron-down"></span>
                  </button>
                  <ul class="nav-submenu" id="${esc(item.subId)}">
                    ${item.subs.map((sub) => sub.action
                      ? `<li><button class="nav-sublink" data-action="${esc(sub.action)}" type="button">${esc(sub.label)}</button></li>`
                      : `<li><button class="nav-sublink" data-nav="${esc(sub.nav)}" type="button">${esc(sub.label)}</button></li>`
                    ).join('')}
                  </ul>
                </li>
              `;
            }
            return `
              <li class="nav-item">
                <button class="nav-link" data-nav="${esc(item.nav)}" type="button">
                  <span class="icon-slot" data-icon="${esc(item.icon)}"></span>
                  <span class="nav-label">${esc(item.label)}</span>
                  ${item.badge ? `<span class="nav-badge">${pendingRsv}</span>` : ''}
                </button>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    `).join('');

    hydrateIcons(navEl);
    navEl.querySelectorAll('[data-toggle-sub]').forEach((btn) => {
      btn.addEventListener('click', () => btn.closest('.nav-item').classList.toggle('open'));
    });
  }

  // ------------------------------------------------------------------------
  // 3. TOASTS, MODALS & CONFIRMATION DIALOGS
  // ------------------------------------------------------------------------
  function showToast(title, msg = '', kind = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${kind}`;
    const iconName = kind === 'error' ? 'alert-triangle' : (kind === 'warning' ? 'clock-alert' : 'check');
    const iconColor = kind === 'error' ? '#DC2626' : (kind === 'warning' ? '#D97706' : '#16A34A');
    toast.innerHTML = `
      <div style="color:${iconColor};margin-top:2px;">${icon(iconName)}</div>
      <div style="flex:1;min-width:0;">
        <div class="toast-title">${esc(title)}</div>
        ${msg ? `<div class="toast-msg">${esc(msg)}</div>` : ''}
      </div>
      <button class="btn btn-ghost btn-icon" style="width:26px;height:26px;" aria-label="Tutup">${icon('x')}</button>
    `;
    toast.querySelector('button').addEventListener('click', () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 4200);
  }

  function openModal({ title, bodyHtml, footerHtml = '', size = '' }) {
    const overlay = document.getElementById('modalOverlay');
    const dialog = document.getElementById('modalDialog');
    dialog.className = `modal-dialog ${size}`.trim();
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('modalFooter').innerHTML = footerHtml;
    overlay.classList.add('open');
    hydrateIcons(dialog);
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
  }

  function confirmDialog({ title, message, confirmLabel = 'Ya, Hapus Data', onConfirm }) {
    openModal({
      title,
      size: 'sm',
      bodyHtml: `
        <div style="display:flex;gap:14px;align-items:flex-start;">
          <div style="width:44px;height:44px;border-radius:12px;background:var(--danger-bg);color:var(--danger);display:grid;place-items:center;flex-shrink:0;">
            ${icon('alert-triangle')}
          </div>
          <div>
            <p style="margin:0;font-size:0.9rem;font-weight:600;color:var(--text-primary);">Konfirmasi Tindakan</p>
            <p style="margin:6px 0 0;font-size:0.83rem;color:var(--text-secondary);line-height:1.5;">${esc(message)}</p>
          </div>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-outline" type="button" id="confirmCancelBtn">Batal</button>
        <button class="btn btn-danger" type="button" id="confirmOkBtn">${esc(confirmLabel)}</button>
      `
    });
    document.getElementById('confirmCancelBtn').addEventListener('click', closeModal);
    document.getElementById('confirmOkBtn').addEventListener('click', () => {
      closeModal();
      onConfirm();
    });
  }

  // ------------------------------------------------------------------------
  // 4. STATUS BADGE HELPER & BOOK THUMBNAIL HELPER
  // ------------------------------------------------------------------------
  function statusBadge(status) {
    const map = {
      'Dipinjam': 'badge-dipinjam',
      'Dikembalikan': 'badge-dikembalikan',
      'Terlambat': 'badge-terlambat',
      'Menunggu Persetujuan': 'badge-menunggu',
      'Tersedia': 'badge-tersedia',
      'Stok Terbatas': 'badge-terbatas',
      'Habis': 'badge-habis',
      'Aktif': 'badge-aktif',
      'Nonaktif': 'badge-nonaktif',
      'Lunas': 'badge-lunas',
      'Belum Lunas': 'badge-belum-lunas',
      'Menunggu': 'badge-menunggu',
      'Siap Diambil': 'badge-tersedia',
      'Disetujui': 'badge-tersedia',
      'Proses Pengadaan': 'badge-info',
      'Menunggu Verifikasi': 'badge-menunggu'
    };
    return `<span class="badge ${map[status] || 'badge-info'}">${esc(status)}</span>`;
  }

  function bookStockStatus(book) {
    if (book.stokTersedia <= 0) return 'Habis';
    if (book.stokTersedia <= 2) return 'Stok Terbatas';
    return 'Tersedia';
  }

  function bookCoverThumb(book) {
    if (book.coverImage) {
      return `<div class="book-cover-mini"><img src="${esc(book.coverImage)}" alt="${esc(book.judul)}"></div>`;
    }
    const initials = book.judul.split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase();
    return `<div class="book-cover-mini" style="background:linear-gradient(145deg, ${esc(book.coverColor || '#14532D')}, #16A34A);">${esc(initials)}</div>`;
  }

  const STORE_KEY = 'unpam_library_store_v1';
  const PERSIST_KEYS = [
    'settings', 'categories', 'racks', 'books', 'members',
    'loans', 'staff', 'reservations', 'fines', 'procurements',
    'activities', 'notifications'
  ];

  function addActivity(type, title, desc) {
    STORE.activities.unshift({ type, title, desc, time: 'Baru saja' });
    if (STORE.activities.length > 10) STORE.activities.pop();
  }

  function pushNotification(title, desc, kind = 'gold') {
    STORE.notifications.unshift({
      id: Date.now(),
      title,
      desc,
      time: 'Baru saja',
      unread: true,
      kind
    });
    if (STORE.notifications.length > 12) STORE.notifications.pop();
    if (document.getElementById('notifList')) renderNotifications();
  }

  function snapshotStore() {
    const snap = {};
    PERSIST_KEYS.forEach((k) => { snap[k] = STORE[k]; });
    return JSON.stringify(snap);
  }

  let DEFAULT_STORE_JSON = '';

  function saveStore() {
    try {
      localStorage.setItem(STORE_KEY, snapshotStore());
    } catch (_) {
      // Ignore quota errors in restricted mode
    }
    const pendingRsv = STORE.reservations.filter((r) => r.status === 'Menunggu').length;
    document.querySelectorAll('#sidebarNav .nav-badge').forEach((b) => { b.textContent = pendingRsv; });
  }

  function loadStore() {
    const defaultCovers = Object.fromEntries(STORE.books.map((b) => [b.kode, b.coverImage]));
    if (!DEFAULT_STORE_JSON) DEFAULT_STORE_JSON = snapshotStore();
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      PERSIST_KEYS.forEach((k) => {
        if (parsed[k] !== undefined) STORE[k] = parsed[k];
      });
      // Backfill default book covers for existing stored sessions
      STORE.books.forEach((b) => {
        if (!b.coverImage && defaultCovers[b.kode]) {
          b.coverImage = defaultCovers[b.kode];
        }
      });
    } catch (_) {
      // Fallback to default seed data if storage is corrupted
    }
  }

  function resetStoreToDefaults() {
    if (!DEFAULT_STORE_JSON) return;
    const parsed = JSON.parse(DEFAULT_STORE_JSON);
    PERSIST_KEYS.forEach((k) => { STORE[k] = parsed[k]; });
    saveStore();
  }

  function processReturnLoan(loanId, returnDateStr = new Date().toISOString().slice(0, 10)) {
    const loan = STORE.loans.find((x) => x.id === loanId);
    if (!loan || loan.status === 'Dikembalikan') return null;
    const due = new Date(loan.jatuhTempo);
    const ret = new Date(returnDateStr);
    const diffDays = Math.max(0, Math.floor((ret - due) / 86400000));
    const fine = diffDays * STORE.settings.dendaPerHari;

    loan.status = 'Dikembalikan';
    loan.tglKembali = returnDateStr;
    const book = STORE.books.find((b) => b.id === loan.bookId);
    if (book) book.stokTersedia = Math.min(book.stokTotal, book.stokTersedia + 1);
    if (fine > 0) {
      STORE.fines.unshift({
        id: `DND-2026-0${20 + STORE.fines.length}`,
        trxId: loan.id, nama: loan.nama, nim: loan.nim, buku: loan.judul,
        terlambatHari: diffDays, total: fine, status: 'Belum Lunas'
      });
    }
    addActivity('return', 'Memproses Pengembalian', `${loan.id} oleh ${loan.nama} selesai dikembalikan${fine > 0 ? ` (Denda ${formatRupiah(fine)})` : ''}.`);
    pushNotification('Pengembalian Buku Diproses', `${loan.nama} mengembalikan "${loan.judul}".`, 'success');
    saveStore();
    return { loan, diffDays, fine };
  }

  function convertReservationToLoan(rsvId) {
    const r = STORE.reservations.find((x) => x.id === rsvId);
    if (!r) return false;
    const book = STORE.books.find((b) => b.kode === r.kode || b.judul === r.judul);
    const member = STORE.members.find((m) => m.nim === r.nim) || STORE.members[0];
    if (!book || book.stokTersedia < 1) {
      showToast('Stok Habis', `Stok buku "${r.judul}" sedang kosong.`, 'error');
      return false;
    }
    const todayStr = new Date().toISOString().slice(0, 10);
    const dueStr = new Date(Date.now() + STORE.settings.lamaPinjamHari * 86400000).toISOString().slice(0, 10);
    const newId = `TRX-2026-${1051 + STORE.loans.length}`;
    STORE.loans.unshift({
      id: newId,
      memberId: member.id,
      nama: r.nama,
      nim: r.nim,
      bookId: book.id,
      judul: book.judul,
      tglPinjam: todayStr,
      jatuhTempo: dueStr,
      tglKembali: null,
      status: 'Dipinjam'
    });
    book.stokTersedia -= 1;
    r.status = 'Selesai';
    addActivity('loan', 'Penyerahan Buku Reservasi', `${r.id} diserahkan kepada ${r.nama} sebagai pinjaman ${newId}.`);
    pushNotification('Buku Diserahkan ke Peminjam', `${r.nama} meminjam "${book.judul}" (${newId}).`, 'success');
    saveStore();
    showToast('Peminjaman Aktif Dibuat', `${r.id} dikonversi menjadi transaksi ${newId}.`);
    return true;
  }

  // ------------------------------------------------------------------------
  // 5. CHARTS RENDERER (INTERACTIVE SVG CHARTS)
  // ------------------------------------------------------------------------
  function renderLineChart(containerId, period) {
    const host = document.getElementById(containerId);
    if (!host) return;
    const data = LINE_SERIES[period] || LINE_SERIES.bulanan;
    const W = 640, H = 250, padL = 46, padR = 18, padT = 20, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(...data.pinjam, ...data.kembali) * 1.15;
    const n = data.labels.length;

    const xAt = (i) => padL + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW);
    const yAt = (v) => padT + plotH - (v / maxVal) * plotH;

    const buildSmoothPath = (vals) => {
      return vals.map((v, i) => {
        const x = xAt(i), y = yAt(v);
        if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`;
        const px = xAt(i - 1), py = yAt(vals[i - 1]);
        const cx = ((px + x) / 2).toFixed(1);
        return `C ${cx} ${py.toFixed(1)}, ${cx} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
    };

    const pPath = buildSmoothPath(data.pinjam);
    const kPath = buildSmoothPath(data.kembali);
    const areaPath = `${pPath} L ${xAt(n - 1).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${xAt(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const y = (padT + plotH - t * plotH).toFixed(1);
      const val = Math.round(maxVal * t);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0" stroke-dasharray="4 4"/>
        <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="10.5" fill="#64748B">${val >= 1000 ? (val / 1000).toFixed(1) + 'k' : val}</text>
      `;
    }).join('');

    const xLabels = data.labels.map((lbl, i) => `
      <text x="${xAt(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#64748B">${esc(lbl)}</text>
    `).join('');

    const hitZones = data.labels.map((lbl, i) => {
      const x = xAt(i);
      const yp = yAt(data.pinjam[i]);
      const yk = yAt(data.kembali[i]);
      return `
        <g class="line-point" data-idx="${i}" data-label="${esc(lbl)}" data-p="${data.pinjam[i]}" data-k="${data.kembali[i]}" style="cursor:pointer;">
          <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + plotH}" stroke="transparent" stroke-width="24"/>
          <circle cx="${x.toFixed(1)}" cy="${yp.toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="#16A34A" stroke-width="2.5"/>
          <circle cx="${x.toFixed(1)}" cy="${yk.toFixed(1)}" r="4" fill="#FFFFFF" stroke="#D4AF37" stroke-width="2.3"/>
        </g>
      `;
    }).join('');

    host.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="245" style="overflow:visible;">
        <defs>
          <linearGradient id="emeraldArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#16A34A" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#16A34A" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        ${gridLines}
        ${xLabels}
        <path d="${areaPath}" fill="url(#emeraldArea)"/>
        <path d="${kPath}" fill="none" stroke="#D4AF37" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path d="${pPath}" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round"/>
        ${hitZones}
      </svg>
      <div class="chart-tooltip" id="lineTooltip"></div>
    `;

    const tip = host.querySelector('#lineTooltip');
    host.querySelectorAll('.line-point').forEach((pt) => {
      pt.addEventListener('mouseenter', (e) => {
        const rect = host.getBoundingClientRect();
        const svgRect = pt.querySelector('circle').getBoundingClientRect();
        tip.innerHTML = `
          <div style="font-weight:700;margin-bottom:3px;color:#F8FAFC;">${esc(pt.dataset.label)}</div>
          <div style="color:#86EFAC;">● Peminjaman: <strong>${formatNumber(pt.dataset.p)}</strong></div>
          <div style="color:#FDE047;">● Pengembalian: <strong>${formatNumber(pt.dataset.k)}</strong></div>
        `;
        tip.style.left = `${svgRect.left - rect.left + 4}px`;
        tip.style.top = `${svgRect.top - rect.top - 6}px`;
        tip.classList.add('visible');
      });
      pt.addEventListener('mouseleave', () => tip.classList.remove('visible'));
    });
  }

  function renderDonutChart(containerId) {
    const host = document.getElementById(containerId);
    if (!host) return;
    const cats = STORE.categories;
    const total = cats.reduce((s, c) => s + c.koleksi, 0);
    const R = 70, C = 2 * Math.PI * R;
    let offset = 0;

    const segments = cats.map((c, idx) => {
      const frac = c.koleksi / total;
      const dash = frac * C;
      const seg = `
        <circle class="donut-seg" data-idx="${idx}" cx="95" cy="95" r="${R}"
          fill="none" stroke="${c.warna}" stroke-width="22"
          stroke-dasharray="${Math.max(0, dash - 3).toFixed(2)} ${C.toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 95 95)"
          style="transition:stroke-width 0.16s ease;cursor:pointer;"/>
      `;
      offset += dash;
      return seg;
    }).join('');

    const rows = cats.map((c, idx) => {
      const pct = Math.round((c.koleksi / total) * 100);
      return `
        <div class="donut-row" data-idx="${idx}">
          <div class="donut-row-left">
            <span class="legend-dot" style="background:${c.warna};"></span>
            <span class="donut-row-name">${esc(c.nama)}</span>
          </div>
          <span class="donut-row-val tabular">${pct}%</span>
        </div>
      `;
    }).join('');

    host.innerHTML = `
      <div class="donut-layout">
        <div class="donut-svg-wrap">
          <svg viewBox="0 0 190 190" width="190" height="190">${segments}</svg>
          <div class="donut-center">
            <strong id="donutCenterVal" class="tabular">${formatNumber(total)}</strong>
            <span id="donutCenterLbl">Total Koleksi</span>
          </div>
        </div>
        <div class="donut-list">${rows}</div>
      </div>
    `;

    const cVal = host.querySelector('#donutCenterVal');
    const cLbl = host.querySelector('#donutCenterLbl');
    const highlight = (idx) => {
      host.querySelectorAll('.donut-seg').forEach((s, i) => {
        s.setAttribute('stroke-width', i === idx ? '27' : '22');
      });
      host.querySelectorAll('.donut-row').forEach((r, i) => {
        r.classList.toggle('active', i === idx);
      });
      if (idx >= 0) {
        cVal.textContent = formatNumber(cats[idx].koleksi);
        cLbl.textContent = cats[idx].nama;
      } else {
        cVal.textContent = formatNumber(total);
        cLbl.textContent = 'Total Koleksi';
      }
    };
    host.querySelectorAll('.donut-seg, .donut-row').forEach((el) => {
      const idx = Number(el.dataset.idx);
      el.addEventListener('mouseenter', () => highlight(idx));
      el.addEventListener('mouseleave', () => highlight(-1));
    });
  }

  function renderBarChart(containerId) {
    const host = document.getElementById(containerId);
    if (!host) return;
    const W = 620, H = 240, padL = 44, padR = 14, padT = 26, padB = 32;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxV = Math.max(...MONTHLY_ACTIVITY.map((d) => d.val)) * 1.15;
    const bw = (plotW / MONTHLY_ACTIVITY.length) * 0.62;
    const step = plotW / MONTHLY_ACTIVITY.length;

    const grid = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const y = (padT + plotH - t * plotH).toFixed(1);
      const val = Math.round(maxV * t);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0" stroke-dasharray="4 4"/>
        <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="10.5" fill="#64748B">${(val / 1000).toFixed(1)}k</text>
      `;
    }).join('');

    const bars = MONTHLY_ACTIVITY.map((d, i) => {
      const bh = (d.val / maxV) * plotH;
      const x = padL + i * step + (step - bw) / 2;
      const y = padT + plotH - bh;
      const isPeak = d.label === 'Okt';
      return `
        <g class="bar-col" data-label="${d.label}" data-val="${d.val}" style="cursor:pointer;">
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="7"
            fill="${isPeak ? 'url(#barGoldGreen)' : 'url(#barGreen)'}"/>
          <text x="${(x + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#64748B">${d.label}</text>
        </g>
      `;
    }).join('');

    host.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="235">
        <defs>
          <linearGradient id="barGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#16A34A"/>
            <stop offset="100%" stop-color="#14532D" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="barGoldGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#14532D"/>
          </linearGradient>
        </defs>
        ${grid}
        ${bars}
      </svg>
      <div class="chart-tooltip" id="barTooltip"></div>
    `;

    const tip = host.querySelector('#barTooltip');
    host.querySelectorAll('.bar-col').forEach((col) => {
      col.addEventListener('mouseenter', () => {
        const hostRect = host.getBoundingClientRect();
        const r = col.querySelector('rect').getBoundingClientRect();
        tip.innerHTML = `<strong>${col.dataset.label} 2026</strong><br>${formatNumber(col.dataset.val)} transaksi`;
        tip.style.left = `${r.left - hostRect.left + r.width / 2}px`;
        tip.style.top = `${r.top - hostRect.top - 4}px`;
        tip.classList.add('visible');
      });
      col.addEventListener('mouseleave', () => tip.classList.remove('visible'));
    });
  }

  function renderStockGauge(containerId, stats) {
    const host = document.getElementById(containerId);
    if (!host) return;
    const { total, tersedia, dipinjam, rusak, hilang } = stats;
    const R = 76;
    const semi = Math.PI * R;
    const segs = [
      { val: tersedia, color: '#16A34A' },
      { val: dipinjam, color: '#D4AF37' },
      { val: rusak, color: '#D97706' },
      { val: hilang, color: '#DC2626' }
    ];
    let acc = 0;
    const arcs = segs.map((s) => {
      const len = (s.val / total) * semi;
      const el = `<circle cx="110" cy="108" r="${R}" fill="none" stroke="${s.color}" stroke-width="18"
        stroke-dasharray="${Math.max(2, len - 2).toFixed(2)} ${semi * 2}"
        stroke-dashoffset="${(-acc).toFixed(2)}" transform="rotate(180 110 108)" stroke-linecap="butt"/>`;
      acc += len;
      return el;
    }).join('');

    host.innerHTML = `
      <div class="stock-gauge-wrap">
        <div style="position:relative;width:220px;height:126px;">
          <svg viewBox="0 0 220 124" width="220" height="124">
            <circle cx="110" cy="108" r="${R}" fill="none" stroke="#F1F5F9" stroke-width="18"
              stroke-dasharray="${semi.toFixed(2)} ${semi * 2}" transform="rotate(180 110 108)"/>
            ${arcs}
          </svg>
          <div style="position:absolute;left:0;right:0;bottom:8px;text-align:center;">
            <div class="tabular" style="font-size:1.55rem;font-weight:800;color:var(--primary);line-height:1.1;">${formatNumber(total)}</div>
            <div style="font-size:0.74rem;color:var(--text-secondary);font-weight:600;">Total Eksemplar</div>
          </div>
        </div>
        <div class="stock-metrics-grid">
          <div class="stock-metric-box">
            <div class="stock-metric-head"><span class="legend-dot" style="background:#16A34A;"></span>Buku Tersedia</div>
            <div class="stock-metric-val tabular">${formatNumber(tersedia)}</div>
          </div>
          <div class="stock-metric-box">
            <div class="stock-metric-head"><span class="legend-dot" style="background:#D4AF37;"></span>Buku Dipinjam</div>
            <div class="stock-metric-val tabular">${formatNumber(dipinjam)}</div>
          </div>
          <div class="stock-metric-box">
            <div class="stock-metric-head"><span class="legend-dot" style="background:#D97706;"></span>Buku Rusak</div>
            <div class="stock-metric-val tabular">${formatNumber(rusak)}</div>
          </div>
          <div class="stock-metric-box">
            <div class="stock-metric-head"><span class="legend-dot" style="background:#DC2626;"></span>Buku Hilang</div>
            <div class="stock-metric-val tabular">${formatNumber(hilang)}</div>
          </div>
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------------------
  // 6. COMPUTED METRICS
  // ------------------------------------------------------------------------
  function computeStats() {
    const activeLoansCount = STORE.loans.filter((l) => l.status === 'Dipinjam' || l.status === 'Terlambat').length;
    const lateLoansCount = STORE.loans.filter((l) => l.status === 'Terlambat').length;
    const totalBooks = 18420 + (STORE.books.length - 10);
    const totalMembers = 12640 + (STORE.members.length - 8);
    const dipinjam = 1480 + activeLoansCount;
    const terlambat = 46 + lateLoansCount;
    const rusak = 168;
    const hilang = 55;
    const tersedia = totalBooks - dipinjam - rusak - hilang;
    return { totalBooks, totalMembers, dipinjam, terlambat, tersedia, rusak, hilang };
  }

  // ------------------------------------------------------------------------
  // 7. PAGE VIEWS RENDERERS
  // ------------------------------------------------------------------------
  function renderDashboard() {
    const stats = computeStats();
    const todayFormatted = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date());

    const timelineIconMap = {
      loan: { bg: '#ECFDF5', color: '#16A34A', ic: 'book-check' },
      book: { bg: '#FEF9E7', color: '#B59024', ic: 'book-open' },
      return: { bg: '#F0F9FF', color: '#0284C7', ic: 'rotate-ccw' },
      member: { bg: '#F1F5F9', color: '#14532D', ic: 'users' },
      stock: { bg: '#FFFBEB', color: '#D97706', ic: 'boxes' }
    };

    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <!-- A. WELCOME SECTION (PHP partial: dashboard/welcome.php) -->
      <section class="welcome-banner">
        <div class="welcome-copy">
          <h1>Selamat Datang, Administrator!</h1>
          <p>Kelola aktivitas dan operasional Perpustakaan Universitas Pamulang melalui satu platform manajemen perpustakaan digital.</p>
          <div class="welcome-meta">
            <span class="meta-pill gold">${icon('sparkles')} Tahun Akademik: ${esc(STORE.settings.tahunAkademik)}</span>
            <span class="meta-pill">${icon('calendar')} ${esc(todayFormatted)}</span>
            <span class="meta-pill status-ok"><span class="pulse-dot"></span> Sistem Perpustakaan Aktif &amp; Normal</span>
          </div>
        </div>
        <div class="welcome-actions">
          <button class="btn btn-emerald" type="button" data-action="modal-add-book">${icon('plus')} Tambah Buku</button>
          <button class="btn btn-outline" type="button" data-action="modal-add-member">${icon('plus')} Tambah Anggota</button>
        </div>
      </section>

      <!-- B. STATISTIK UTAMA (4 KPI CARDS) -->
      <section class="kpi-grid" aria-label="Statistik Utama Perpustakaan">
        <article class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">Total Koleksi Buku</span>
            <div class="kpi-icon green">${icon('book-open')}</div>
          </div>
          <div class="kpi-value-row">
            <strong class="kpi-value tabular">${formatNumber(stats.totalBooks)}</strong>
            <span class="trend-pill up">${icon('arrow-up-right')} +4,8%</span>
          </div>
          <div class="kpi-foot">
            <span>Koleksi siap dipinjam</span>
            <strong class="tabular" style="color:var(--primary);">${formatNumber(stats.tersedia)} eks</strong>
          </div>
        </article>

        <article class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">Total Anggota</span>
            <div class="kpi-icon emerald">${icon('users')}</div>
          </div>
          <div class="kpi-value-row">
            <strong class="kpi-value tabular">${formatNumber(stats.totalMembers)}</strong>
            <span class="trend-pill up">${icon('arrow-up-right')} +6,2%</span>
          </div>
          <div class="kpi-foot">
            <span>Mahasiswa &amp; dosen aktif</span>
            <strong class="tabular" style="color:var(--secondary);">11.980 aktif</strong>
          </div>
        </article>

        <article class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">Buku Sedang Dipinjam</span>
            <div class="kpi-icon gold">${icon('book-check')}</div>
          </div>
          <div class="kpi-value-row">
            <strong class="kpi-value tabular">${formatNumber(stats.dipinjam)}</strong>
            <span class="trend-pill up">${icon('arrow-up-right')} +3,1%</span>
          </div>
          <div class="kpi-foot">
            <span>Sirkulasi berjalan</span>
            <strong class="tabular" style="color:#856404;">942 transaksi</strong>
          </div>
        </article>

        <article class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">Buku Terlambat Dikembalikan</span>
            <div class="kpi-icon red">${icon('clock-alert')}</div>
          </div>
          <div class="kpi-value-row">
            <strong class="kpi-value tabular">${formatNumber(stats.terlambat)}</strong>
            <span class="trend-pill good-down">${icon('arrow-down-right')} -12,5%</span>
          </div>
          <div class="kpi-foot">
            <span>Perlu tindak lanjut segera</span>
            <button class="btn btn-ghost btn-sm" style="padding:2px 8px;color:var(--danger);" data-nav="denda" type="button">Tinjau →</button>
          </div>
        </article>
      </section>

      <!-- 5. QUICK ACTION PANEL -->
      <section class="quick-actions-bar" aria-label="Pintasan Aksi Cepat">
        <div class="quick-actions-label">${icon('sparkles')} Aksi Cepat</div>
        <div class="quick-actions-list">
          <button class="quick-btn" type="button" data-action="modal-add-book">${icon('plus')} Tambah Buku</button>
          <button class="quick-btn" type="button" data-action="modal-add-member">${icon('plus')} Tambah Anggota</button>
          <button class="quick-btn" type="button" data-nav="peminjaman">${icon('book-check')} Peminjaman Baru</button>
          <button class="quick-btn" type="button" data-nav="pengembalian">${icon('rotate-ccw')} Pengembalian Buku</button>
          <button class="quick-btn" type="button" data-action="modal-add-category">${icon('tags')} Tambah Kategori</button>
          <button class="quick-btn" type="button" data-nav="laporan-peminjaman">${icon('bar-chart-3')} Lihat Laporan</button>
        </div>
      </section>

      <!-- C. GRAFIK DAN ANALITIK -->
      <section class="charts-grid">
        <!-- 1. Line Chart Peminjaman & Pengembalian -->
        <article class="card col-span-7">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Aktivitas Peminjaman &amp; Pengembalian</h3>
              <p>Perbandingan tren sirkulasi buku Perpustakaan UNPAM</p>
            </div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <div class="chart-legend">
                <span class="legend-item"><span class="legend-dot" style="background:#14532D;"></span> Peminjaman</span>
                <span class="legend-item"><span class="legend-dot" style="background:#D4AF37;"></span> Pengembalian</span>
              </div>
              <div class="segmented-control" id="linePeriodFilter">
                ${['harian', 'mingguan', 'bulanan', 'tahunan'].map((p) => `
                  <button class="seg-btn ${STORE.chartPeriod === p ? 'active' : ''}" data-period="${p}" type="button">${p[0].toUpperCase() + p.slice(1)}</button>
                `).join('')}
              </div>
            </div>
          </div>
          <div class="card-body">
            <div class="chart-stage" id="lineChartHost"></div>
          </div>
        </article>

        <!-- 2. Donut Chart Kategori Buku -->
        <article class="card col-span-5">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Distribusi Kategori Buku</h3>
              <p>Proporsi koleksi berdasarkan fakultas &amp; keilmuan</p>
            </div>
            <button class="btn btn-outline btn-sm" data-nav="kategori" type="button">Kelola</button>
          </div>
          <div class="card-body">
            <div id="donutChartHost"></div>
          </div>
        </article>

        <!-- 3. Bar Chart Aktivitas Bulanan -->
        <article class="card col-span-8">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Grafik Aktivitas Perpustakaan Bulanan</h3>
              <p>Total volume transaksi peminjaman &amp; pengembalian sepanjang tahun 2026</p>
            </div>
            <span class="badge badge-gold">Puncak: Oktober (6.790 trx)</span>
          </div>
          <div class="card-body">
            <div class="chart-stage" id="barChartHost"></div>
          </div>
        </article>

        <!-- 4. Statistik Status Buku -->
        <article class="card col-span-4">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Statistik Status Buku</h3>
              <p>Ringkasan kondisi inventaris koleksi</p>
            </div>
          </div>
          <div class="card-body">
            <div id="stockGaugeHost"></div>
          </div>
        </article>
      </section>

      <!-- 4. TABEL DATA & AKTIVITAS TERBARU -->
      <section class="charts-grid">
        <!-- A. Transaksi Peminjaman Terbaru -->
        <article class="card col-span-8">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Transaksi Peminjaman Terbaru</h3>
              <p>Pantau sirkulasi buku mahasiswa &amp; dosen secara real-time</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button class="btn btn-outline btn-sm" data-nav="riwayat" type="button">Lihat Semua</button>
              <button class="btn btn-emerald btn-sm" data-nav="peminjaman" type="button">${icon('plus')} Pinjam Baru</button>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID Transaksi</th>
                  <th>Nama Anggota</th>
                  <th>NIM / NIDN</th>
                  <th>Judul Buku</th>
                  <th>Tgl Pinjam</th>
                  <th>Batas Kembali</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${STORE.loans.slice(0, 6).map((l) => `
                  <tr>
                    <td><span class="code-chip">${esc(l.id)}</span></td>
                    <td><span class="cell-primary">${esc(l.nama)}</span></td>
                    <td class="tabular">${esc(l.nim)}</td>
                    <td style="max-width:210px;"><span class="cell-primary" style="font-weight:600;">${esc(l.judul)}</span></td>
                    <td class="tabular">${esc(l.tglPinjam)}</td>
                    <td class="tabular">${esc(l.jatuhTempo)}</td>
                    <td>${statusBadge(l.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button class="btn btn-outline btn-icon" data-tooltip="Detail" data-view-loan="${esc(l.id)}" type="button">${icon('eye')}</button>
                        ${l.status !== 'Dikembalikan' ? `<button class="btn btn-emerald btn-sm" data-quick-return="${esc(l.id)}" type="button">Kembali</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </article>

        <!-- C. Aktivitas Sistem Timeline -->
        <article class="card col-span-4">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Aktivitas Sistem</h3>
              <p>Log operasional administrator &amp; petugas</p>
            </div>
          </div>
          <div class="card-body">
            <div class="timeline">
              ${STORE.activities.slice(0, 5).map((act) => {
                const style = timelineIconMap[act.type] || timelineIconMap.book;
                return `
                  <div class="timeline-item">
                    <div class="timeline-icon" style="background:${style.bg};color:${style.color};">${icon(style.ic)}</div>
                    <div class="timeline-body">
                      <div class="timeline-title">${esc(act.title)}</div>
                      <div class="timeline-desc">${esc(act.desc)}</div>
                      <div class="timeline-time">${esc(act.time)}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </article>

        <!-- B. Buku Terbaru Ditambahkan -->
        <article class="card col-span-12">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Buku Terbaru Ditambahkan</h3>
              <p>Daftar akuisisi koleksi terbaru ke katalog Perpustakaan UNPAM</p>
            </div>
            <button class="btn btn-outline btn-sm" data-nav="katalog" type="button">Buka Katalog Lengkap</button>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cover &amp; Judul Buku</th>
                  <th>Kode Buku</th>
                  <th>Penulis</th>
                  <th>Kategori</th>
                  <th>Lokasi Rak</th>
                  <th>Stok</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${STORE.books.slice(0, 5).map((b) => {
                  const st = bookStockStatus(b);
                  return `
                    <tr>
                      <td>
                        <div class="book-cell">
                          ${bookCoverThumb(b)}
                          <div>
                            <div class="cell-primary">${esc(b.judul)}</div>
                            <span class="cell-sub">ISBN ${esc(b.isbn)} · ${esc(b.tahun)}</span>
                          </div>
                        </div>
                      </td>
                      <td><span class="code-chip">${esc(b.kode)}</span></td>
                      <td>${esc(b.penulis)}</td>
                      <td>${esc(b.kategori)}</td>
                      <td><span class="code-chip">${esc(b.rak)}</span></td>
                      <td class="tabular"><strong>${b.stokTersedia}</strong> / ${b.stokTotal}</td>
                      <td>${statusBadge(st)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    `;

    hydrateIcons(page);
    renderLineChart('lineChartHost', STORE.chartPeriod);
    renderDonutChart('donutChartHost');
    renderBarChart('barChartHost');
    renderStockGauge('stockGaugeHost', {
      total: stats.totalBooks,
      tersedia: stats.tersedia,
      dipinjam: stats.dipinjam,
      rusak: stats.rusak,
      hilang: stats.hilang
    });

    // Wire period filter buttons
    page.querySelectorAll('#linePeriodFilter .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        STORE.chartPeriod = btn.dataset.period;
        page.querySelectorAll('#linePeriodFilter .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderLineChart('lineChartHost', STORE.chartPeriod);
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7B. DASHBOARD KHUSUS PETUGAS PERPUSTAKAAN
  // ------------------------------------------------------------------------
  function renderPetugasHome() {
    const activeLoans = STORE.loans.filter((l) => l.status === 'Dipinjam' || l.status === 'Terlambat');
    const lateLoans = STORE.loans.filter((l) => l.status === 'Terlambat');
    const pendingRsv = STORE.reservations.filter((r) => r.status === 'Menunggu');
    const unpaidFines = STORE.fines.filter((f) => f.status === 'Belum Lunas');

    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <section class="welcome-banner">
        <div class="welcome-copy">
          <h1>Selamat Bertugas, Maya Indah Sari!</h1>
          <p>Fokus operasional meja sirkulasi hari ini: layani peminjaman, verifikasi pengembalian, dan setujui antrean reservasi mahasiswa.</p>
          <div class="welcome-meta">
            <span class="meta-pill gold">${icon('sparkles')} Shift Pagi (08.00 - 16.00 WIB)</span>
            <span class="meta-pill status-ok"><span class="pulse-dot"></span> Meja Sirkulasi Kampus Pusat</span>
          </div>
        </div>
        <div class="welcome-actions">
          <button class="btn btn-emerald" type="button" data-nav="peminjaman">${icon('book-check')} Layani Peminjaman</button>
          <button class="btn btn-outline" type="button" data-nav="pengembalian">${icon('rotate-ccw')} Proses Pengembalian</button>
        </div>
      </section>

      <section class="kpi-grid">
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Pinjaman Aktif Berjalan</span><div class="kpi-icon emerald">${icon('book-check')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${activeLoans.length}</strong><span class="trend-pill up">Sirkulasi</span></div>
          <div class="kpi-foot"><span>Transaksi belum kembali</span><button class="btn btn-ghost btn-sm" data-nav="riwayat" type="button">Lihat →</button></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Antrean Reservasi Masuk</span><div class="kpi-icon gold">${icon('bookmark')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${pendingRsv.length}</strong><span class="trend-pill up">Perlu Persetujuan</span></div>
          <div class="kpi-foot"><span>Menunggu konfirmasi petugas</span><button class="btn btn-ghost btn-sm" data-nav="reservasi" type="button">Proses →</button></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Keterlambatan Aktif</span><div class="kpi-icon red">${icon('clock-alert')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${lateLoans.length}</strong><span class="trend-pill down">Jatuh Tempo</span></div>
          <div class="kpi-foot"><span>Perlu penagihan kembali</span><button class="btn btn-ghost btn-sm" data-nav="pengembalian" type="button">Catat →</button></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Tagihan Denda Belum Lunas</span><div class="kpi-icon green">${icon('banknote')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${unpaidFines.length}</strong><span class="trend-pill up">Kasir Sirkulasi</span></div>
          <div class="kpi-foot"><span>Total ${formatRupiah(unpaidFines.reduce((s, f) => s + f.total, 0))}</span><button class="btn btn-ghost btn-sm" data-nav="denda" type="button">Kelola →</button></div>
        </article>
      </section>

      <section class="split-grid">
        <article class="card">
          <div class="card-header">
            <div class="card-title-group"><h3>Antrean Reservasi Buku</h3><p>Setujui permintaan reservasi mahasiswa &amp; dosen</p></div>
            <button class="btn btn-outline btn-sm" data-nav="reservasi" type="button">Semua</button>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID</th><th>Pemohon</th><th>Judul Buku</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${STORE.reservations.filter((r) => r.status !== 'Selesai').map((r) => `
                  <tr>
                    <td><span class="code-chip">${esc(r.id)}</span></td>
                    <td><div class="cell-primary">${esc(r.nama)}</div><span class="cell-sub">${esc(r.nim)}</span></td>
                    <td>${esc(r.judul)}</td>
                    <td>${statusBadge(r.status)}</td>
                    <td>
                      <div class="row-actions">
                        ${r.status === 'Menunggu' ? `<button class="btn btn-emerald btn-sm" data-petugas-approve="${esc(r.id)}" type="button">Setujui</button><button class="btn btn-outline btn-sm" style="color:var(--danger);" data-reject-rsv="${esc(r.id)}" type="button">Tolak</button>` : ''}
                        ${r.status === 'Siap Diambil' ? `<button class="btn btn-primary btn-sm" data-convert-rsv="${esc(r.id)}" type="button">Serahkan Buku</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </article>

        <article class="card">
          <div class="card-header">
            <div class="card-title-group"><h3>Pinjaman Perlu Pengembalian</h3><p>Konfirmasi pengembalian cepat dari meja sirkulasi</p></div>
            <button class="btn btn-outline btn-sm" data-nav="pengembalian" type="button">Form Lengkap</button>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID</th><th>Peminjam</th><th>Batas Kembali</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${activeLoans.map((l) => `
                  <tr>
                    <td><span class="code-chip">${esc(l.id)}</span></td>
                    <td><div class="cell-primary">${esc(l.nama)}</div><span class="cell-sub">${esc(l.judul)}</span></td>
                    <td class="tabular">${esc(l.jatuhTempo)}</td>
                    <td>${statusBadge(l.status)}</td>
                    <td><button class="btn btn-emerald btn-sm" data-quick-return="${esc(l.id)}" type="button">Catat Kembali</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    `;
    hydrateIcons(page);
    page.querySelectorAll('[data-petugas-approve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = STORE.reservations.find((x) => x.id === btn.dataset.petugasApprove);
        if (r) {
          r.status = 'Siap Diambil';
          addActivity('loan', 'Menyetujui Reservasi', `${r.id} (${r.judul}) untuk ${r.nama} ditandai Siap Diambil.`);
          pushNotification('Reservasi Siap Diambil', `${r.judul} siap diambil oleh ${r.nama}.`, 'success');
          saveStore();
        }
        showToast('Reservasi Disetujui', `Buku ${r.kode} siap diambil oleh ${r.nama}.`);
        renderPetugasHome();
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7C. PORTAL KHUSUS MAHASISWA / ANGGOTA
  // ------------------------------------------------------------------------
  function renderMemberHome() {
    const me = STORE.members.find((m) => m.nim === STORE.currentMemberNim) || STORE.members[0];
    const myLoans = STORE.loans.filter((l) => l.nim === me.nim);
    const myActive = myLoans.filter((l) => l.status !== 'Dikembalikan');
    const myReservations = STORE.reservations.filter((r) => r.nim === me.nim);
    const myUnpaidFines = STORE.fines.filter((f) => f.nim === me.nim && f.status === 'Belum Lunas').reduce((s, f) => s + f.total, 0);
    const recommended = STORE.books.filter((b) => b.kategori === 'Teknik Informatika' && b.stokTersedia > 0).slice(0, 4);

    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <section class="welcome-banner">
        <div class="welcome-copy">
          <h1>Halo, ${esc(me.nama)}!</h1>
          <p>Selamat datang di Portal Anggota Perpustakaan Universitas Pamulang. Cari referensi kuliah, pantau jatuh tempo pinjaman, atau ajukan reservasi buku secara mandiri.</p>
          <div class="welcome-meta">
            <span class="meta-pill gold">${icon('user')} NIM: ${esc(me.nim)} · ${esc(me.prodi)}</span>
            <span class="meta-pill status-ok"><span class="pulse-dot"></span> Keanggotaan Aktif (Kuota ${myActive.length}/${STORE.settings.maksBuku} buku)</span>
          </div>
        </div>
        <div class="welcome-actions">
          <button class="btn btn-emerald" type="button" data-nav="katalog">${icon('search')} Jelajahi Katalog Buku</button>
          <button class="btn btn-outline" type="button" data-nav="riwayat-saya">${icon('history')} Peminjaman Saya</button>
        </div>
      </section>

      <section class="kpi-grid">
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Buku Sedang Dipinjam</span><div class="kpi-icon emerald">${icon('book-check')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${myActive.length}</strong><span class="trend-pill up">Maks ${STORE.settings.maksBuku}</span></div>
          <div class="kpi-foot"><span>Sisa kuota pinjam Anda</span><strong>${Math.max(0, STORE.settings.maksBuku - myActive.length)} buku</strong></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Total Riwayat Pinjam</span><div class="kpi-icon green">${icon('history')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${myLoans.length}</strong><span class="trend-pill up">Semester Ini</span></div>
          <div class="kpi-foot"><span>Tercatat di sistem</span><button class="btn btn-ghost btn-sm" data-nav="riwayat-saya" type="button">Detail →</button></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Reservasi Saya</span><div class="kpi-icon gold">${icon('bookmark')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${myReservations.length}</strong><span class="trend-pill up">Antrean</span></div>
          <div class="kpi-foot"><span>Status pemesanan buku</span><button class="btn btn-ghost btn-sm" data-nav="reservasi-saya" type="button">Lihat →</button></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Tagihan Denda Aktif</span><div class="kpi-icon ${myUnpaidFines > 0 ? 'red' : 'green'}">${icon('banknote')}</div></div>
          <div class="kpi-value-row"><strong class="kpi-value tabular">${formatRupiah(myUnpaidFines)}</strong></div>
          <div class="kpi-foot"><span>${myUnpaidFines === 0 ? 'Bebas tanggungan denda' : 'Segera lunasi di loket'}</span><button class="btn btn-ghost btn-sm" data-nav="denda-saya" type="button">Kartu ID →</button></div>
        </article>
      </section>

      <section class="split-grid">
        <article class="card">
          <div class="card-header">
            <div class="card-title-group"><h3>Buku yang Sedang Anda Pinjam</h3><p>Pastikan pengembalian sebelum tanggal jatuh tempo</p></div>
          </div>
          ${myActive.length === 0 ? `<div class="empty-state"><h4>Tidak ada pinjaman aktif</h4><p>Jelajahi katalog untuk meminjam atau mereservasi buku kuliah Anda.</p></div>` : `
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr><th>Judul Buku</th><th>Tgl Pinjam</th><th>Batas Kembali</th><th>Status</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${myActive.map((l) => `
                    <tr>
                      <td><div class="cell-primary">${esc(l.judul)}</div><span class="cell-sub">${esc(l.id)}</span></td>
                      <td class="tabular">${esc(l.tglPinjam)}</td>
                      <td class="tabular"><strong>${esc(l.jatuhTempo)}</strong></td>
                      <td>${statusBadge(l.status)}</td>
                      <td><button class="btn btn-outline btn-sm" data-member-extend="${esc(l.id)}" type="button">Perpanjang +7h</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </article>

        <article class="card">
          <div class="card-header">
            <div class="card-title-group"><h3>Rekomendasi Teknik Informatika</h3><p>Koleksi populer sesuai program studi Anda</p></div>
            <button class="btn btn-outline btn-sm" data-nav="katalog" type="button">Lihat Katalog</button>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Buku</th><th>Rak</th><th>Stok</th><th>Aksi</th></tr></thead>
              <tbody>
                ${recommended.map((b) => `
                  <tr>
                    <td>
                      <div class="book-cell">
                        ${bookCoverThumb(b)}
                        <div><div class="cell-primary">${esc(b.judul)}</div><span class="cell-sub">${esc(b.penulis)}</span></div>
                      </div>
                    </td>
                    <td><span class="code-chip">${esc(b.rak)}</span></td>
                    <td class="tabular"><strong>${b.stokTersedia}</strong> eks</td>
                    <td><button class="btn btn-emerald btn-sm" data-reserve-book="${b.id}" type="button">Reservasi</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    `;
    hydrateIcons(page);
  }

  function renderMemberLoans() {
    const myLoans = STORE.loans.filter((l) => l.nim === STORE.currentMemberNim);
    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <section class="card">
        <div class="card-header">
          <div class="card-title-group"><h3>Peminjaman &amp; Riwayat Saya</h3><p>Hanya menampilkan transaksi milik akun Anda (NIM ${esc(STORE.currentMemberNim)})</p></div>
          <button class="btn btn-emerald btn-sm" data-nav="katalog" type="button">${icon('search')} Cari Buku Lain</button>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>ID Transaksi</th><th>Judul Buku</th><th>Tgl Pinjam</th><th>Jatuh Tempo</th><th>Tgl Kembali</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              ${myLoans.map((l) => `
                <tr>
                  <td><span class="code-chip">${esc(l.id)}</span></td>
                  <td><span class="cell-primary">${esc(l.judul)}</span></td>
                  <td class="tabular">${esc(l.tglPinjam)}</td>
                  <td class="tabular">${esc(l.jatuhTempo)}</td>
                  <td class="tabular">${esc(l.tglKembali || 'Belum kembali')}</td>
                  <td>${statusBadge(l.status)}</td>
                  <td>${l.status === 'Dipinjam' ? `<button class="btn btn-outline btn-sm" data-member-extend="${esc(l.id)}" type="button">Perpanjang</button>` : '—'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
    hydrateIcons(page);
  }

  function renderMemberReservations() {
    const myRsv = STORE.reservations.filter((r) => r.nim === STORE.currentMemberNim);
    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <section class="card">
        <div class="card-header">
          <div class="card-title-group"><h3>Reservasi Buku Saya</h3><p>Daftar buku yang Anda pesan untuk diambil di meja sirkulasi</p></div>
          <button class="btn btn-emerald btn-sm" data-nav="katalog" type="button">${icon('plus')} Buat Reservasi dari Katalog</button>
        </div>
        ${myRsv.length === 0 ? `
          <div class="empty-state">
            <div class="empty-state-icon">${icon('bookmark')}</div>
            <h4>Belum ada reservasi buku</h4>
            <p>Pilih buku di menu Katalog &amp; Cari Buku lalu tekan tombol Reservasi untuk memesan koleksi.</p>
            <button class="btn btn-emerald btn-sm" data-nav="katalog" type="button">Buka Katalog Buku</button>
          </div>
        ` : `
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID Reservasi</th><th>Judul Buku</th><th>Kode</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${myRsv.map((r) => `
                  <tr>
                    <td><span class="code-chip">${esc(r.id)}</span></td>
                    <td><span class="cell-primary">${esc(r.judul)}</span></td>
                    <td><span class="code-chip">${esc(r.kode)}</span></td>
                    <td class="tabular">${esc(r.tanggal)}</td>
                    <td>${statusBadge(r.status)}</td>
                    <td><button class="btn btn-outline btn-sm" style="color:var(--danger);" data-cancel-my-rsv="${esc(r.id)}" type="button">Batalkan</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `;
    hydrateIcons(page);
    page.querySelectorAll('[data-cancel-my-rsv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STORE.reservations = STORE.reservations.filter((r) => r.id !== btn.dataset.cancelMyRsv);
        saveStore();
        showToast('Reservasi Dibatalkan', 'Pemesanan buku Anda telah dibatalkan.');
        renderMemberReservations();
      });
    });
  }

  function renderMemberFinesAndCard() {
    const me = STORE.members.find((m) => m.nim === STORE.currentMemberNim) || STORE.members[0];
    const myFines = STORE.fines.filter((f) => f.nim === me.nim);
    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <div class="split-grid">
        <section class="member-id-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;gap:11px;min-width:0;">
              <div class="brand-emblem" style="width:40px;height:40px;">
                <img src="assets/logo-unpam.png" alt="Logo Universitas Pamulang">
              </div>
              <div>
                <div style="font-size:0.72rem;letter-spacing:0.08em;color:#D4AF37;font-weight:700;text-transform:uppercase;">Kartu Anggota Digital</div>
                <div style="font-size:1.02rem;font-weight:800;">PERPUSTAKAAN UNIVERSITAS PAMULANG</div>
              </div>
            </div>
            <span class="badge badge-tersedia">AKTIF</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;margin-top:4px;">
            <div class="avatar-circle" style="width:54px;height:54px;font-size:1.1rem;border-color:#D4AF37;">RP</div>
            <div>
              <div style="font-size:1.15rem;font-weight:800;">${esc(me.nama)}</div>
              <div style="font-size:0.82rem;color:#DCFCE7;">NIM ${esc(me.nim)} · ${esc(me.peran)}</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.18);font-size:0.79rem;">
            <div><span style="opacity:0.75;">Program Studi</span><br><strong>${esc(me.prodi)}</strong></div>
            <div><span style="opacity:0.75;">Fakultas</span><br><strong>${esc(me.fakultas)}</strong></div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <div class="card-title-group"><h3>Status Denda Pribadi</h3><p>Riwayat denda keterlambatan akun Anda</p></div>
          </div>
          ${myFines.length === 0 ? `
            <div class="empty-state">
              <div class="empty-state-icon">${icon('check')}</div>
              <h4>Tidak Ada Tagihan Denda</h4>
              <p>Akun Anda bersih dari denda keterlambatan pengembalian buku.</p>
            </div>
          ` : `
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr><th>ID</th><th>Buku</th><th>Terlambat</th><th>Nominal</th><th>Status</th></tr></thead>
                <tbody>
                  ${myFines.map((f) => `<tr><td><span class="code-chip">${esc(f.id)}</span></td><td>${esc(f.buku)}</td><td>${f.terlambatHari} hari</td><td><strong>${formatRupiah(f.total)}</strong></td><td>${statusBadge(f.status)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          `}
        </section>
      </div>
    `;
    hydrateIcons(page);
  }

  // ------------------------------------------------------------------------
  // 8. MANAJEMEN BUKU (KATALOG & KOLEKSI)
  // ------------------------------------------------------------------------
  function renderBooksPage() {
    const q = STORE.filters.katalogSearch.toLowerCase();
    const cat = STORE.filters.katalogKategori;
    const stFilter = STORE.filters.katalogStatus;

    const filtered = STORE.books.filter((b) => {
      const st = bookStockStatus(b);
      const matchQ = !q || [b.judul, b.penulis, b.kode, b.isbn].some((f) => f.toLowerCase().includes(q));
      const matchCat = !cat || b.kategori === cat;
      const matchSt = !stFilter || st === stFilter;
      return matchQ && matchCat && matchSt;
    });

    const perPage = 6;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (STORE.pagination.katalog > totalPages) STORE.pagination.katalog = 1;
    const start = (STORE.pagination.katalog - 1) * perPage;
    const rows = filtered.slice(start, start + perPage);

    const cfg = getRoleCfg();
    const isMember = STORE.currentRole === 'mahasiswa';
    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h3>${isMember ? 'Katalog Koleksi Buku Perpustakaan UNPAM' : 'Daftar Koleksi Buku UNPAM'}</h3>
            <p>Total ${filtered.length} judul ditemukan dari ${STORE.books.length} koleksi tersedia</p>
          </div>
          ${cfg.canAddBook ? `<button class="btn btn-emerald" type="button" data-action="modal-add-book">${icon('plus')} Tambah Buku Baru</button>` : ''}
        </div>

        <div class="table-toolbar">
          <div class="filter-group">
            <div class="search-box">
              ${icon('search')}
              <input id="bookSearchInput" class="input-control" type="search" placeholder="Cari judul, ISBN, kode buku, penulis..." value="${esc(STORE.filters.katalogSearch)}">
            </div>
            <select id="bookCatFilter" class="select-control">
              <option value="">Semua Kategori</option>
              ${STORE.categories.map((c) => `<option value="${esc(c.nama)}" ${cat === c.nama ? 'selected' : ''}>${esc(c.nama)}</option>`).join('')}
            </select>
            <select id="bookStatusFilter" class="select-control">
              <option value="">Semua Status</option>
              ${['Tersedia', 'Stok Terbatas', 'Habis'].map((s) => `<option value="${s}" ${stFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
            ${(q || cat || stFilter) ? `<button id="resetBookFilter" class="btn btn-ghost btn-sm" type="button">Reset Filter</button>` : ''}
          </div>
        </div>

        ${rows.length === 0 ? `
          <div class="empty-state">
            <div class="empty-state-icon">${icon('book-open')}</div>
            <h4>Tidak ada koleksi buku yang cocok</h4>
            <p>Coba ubah kata kunci pencarian atau atur ulang filter kategori dan status buku.</p>
            <button id="emptyResetBooks" class="btn btn-outline btn-sm" type="button">Tampilkan Semua Buku</button>
          </div>
        ` : `
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cover &amp; Judul Buku</th>
                  <th>Kode / ISBN</th>
                  <th>Penulis &amp; Penerbit</th>
                  <th>Kategori</th>
                  <th>Lokasi Rak</th>
                  <th>Stok</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map((b) => `
                  <tr>
                    <td>
                      <div class="book-cell">
                        ${bookCoverThumb(b)}
                        <div>
                          <div class="cell-primary">${esc(b.judul)}</div>
                          <span class="cell-sub">Tahun Terbit: ${esc(b.tahun)}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="code-chip">${esc(b.kode)}</span>
                      <span class="cell-sub">ISBN ${esc(b.isbn)}</span>
                    </td>
                    <td>
                      <div>${esc(b.penulis)}</div>
                      <span class="cell-sub">${esc(b.penerbit)}</span>
                    </td>
                    <td>${esc(b.kategori)}</td>
                    <td><span class="code-chip">${esc(b.rak)}</span></td>
                    <td class="tabular"><strong>${b.stokTersedia}</strong> / ${b.stokTotal}</td>
                    <td>${statusBadge(bookStockStatus(b))}</td>
                    <td>
                      <div class="row-actions">
                        <button class="btn btn-outline btn-icon" data-tooltip="Detail Buku" data-view-book="${b.id}" type="button">${icon('eye')}</button>
                        ${isMember ? (b.stokTersedia > 0 ? `<button class="btn btn-emerald btn-sm" data-reserve-book="${b.id}" type="button">Reservasi</button>` : `<span class="badge badge-habis">Kosong</span>`) : ''}
                        ${cfg.canEditBook ? `<button class="btn btn-outline btn-icon" data-tooltip="Edit Buku" data-edit-book="${b.id}" type="button">${icon('edit-2')}</button>` : ''}
                        ${cfg.canDelete ? `<button class="btn btn-outline btn-icon" style="color:var(--danger);" data-tooltip="Hapus Buku" data-del-book="${b.id}" type="button">${icon('trash-2')}</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${renderPaginationBar('katalog', STORE.pagination.katalog, totalPages, filtered.length)}
        `}
      </section>
    `;

    hydrateIcons(page);
    document.getElementById('bookSearchInput').addEventListener('input', (e) => {
      STORE.filters.katalogSearch = e.target.value;
      STORE.pagination.katalog = 1;
      renderBooksPage();
      const inp = document.getElementById('bookSearchInput');
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });
    document.getElementById('bookCatFilter').addEventListener('change', (e) => {
      STORE.filters.katalogKategori = e.target.value;
      STORE.pagination.katalog = 1;
      renderBooksPage();
    });
    document.getElementById('bookStatusFilter').addEventListener('change', (e) => {
      STORE.filters.katalogStatus = e.target.value;
      STORE.pagination.katalog = 1;
      renderBooksPage();
    });
    const resetFn = () => {
      STORE.filters.katalogSearch = '';
      STORE.filters.katalogKategori = '';
      STORE.filters.katalogStatus = '';
      renderBooksPage();
    };
    document.getElementById('resetBookFilter')?.addEventListener('click', resetFn);
    document.getElementById('emptyResetBooks')?.addEventListener('click', resetFn);
  }

  // ------------------------------------------------------------------------
  // 9. MANAJEMEN ANGGOTA
  // ------------------------------------------------------------------------
  function renderMembersPage() {
    const q = STORE.filters.anggotaSearch.toLowerCase();
    const fak = STORE.filters.anggotaFakultas;
    const st = STORE.filters.anggotaStatus;
    const faculties = [...new Set(STORE.members.map((m) => m.fakultas))];

    const filtered = STORE.members.filter((m) => {
      const matchQ = !q || [m.nama, m.nim, m.prodi, m.email].some((f) => f.toLowerCase().includes(q));
      const matchF = !fak || m.fakultas === fak;
      const matchS = !st || m.status === st;
      return matchQ && matchF && matchS;
    });

    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h3>Data Anggota Perpustakaan UNPAM</h3>
            <p>Mahasiswa dan dosen terdaftar dengan hak akses sirkulasi koleksi</p>
          </div>
          <button class="btn btn-emerald" type="button" data-action="modal-add-member">${icon('plus')} Tambah Anggota</button>
        </div>

        <div class="table-toolbar">
          <div class="filter-group">
            <div class="search-box">
              ${icon('search')}
              <input id="memberSearchInput" class="input-control" type="search" placeholder="Cari nama, NIM/NIDN, program studi..." value="${esc(STORE.filters.anggotaSearch)}">
            </div>
            <select id="memberFakFilter" class="select-control">
              <option value="">Semua Fakultas</option>
              ${faculties.map((f) => `<option value="${esc(f)}" ${fak === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}
            </select>
            <select id="memberStatusFilter" class="select-control">
              <option value="">Semua Status</option>
              <option value="Aktif" ${st === 'Aktif' ? 'selected' : ''}>Aktif</option>
              <option value="Nonaktif" ${st === 'Nonaktif' ? 'selected' : ''}>Nonaktif</option>
            </select>
          </div>
        </div>

        ${filtered.length === 0 ? `
          <div class="empty-state">
            <div class="empty-state-icon">${icon('users')}</div>
            <h4>Data anggota tidak ditemukan</h4>
            <p>Tidak ada anggota yang sesuai dengan filter pencarian Anda.</p>
          </div>
        ` : `
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Nama Anggota</th>
                  <th>NIM / NIDN</th>
                  <th>Program Studi &amp; Fakultas</th>
                  <th>Kontak</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((m) => `
                  <tr>
                    <td>
                      <div class="cell-primary">${esc(m.nama)}</div>
                      <span class="cell-sub">${esc(m.peran)} · Sejak ${esc(m.bergabung)}</span>
                    </td>
                    <td><span class="code-chip tabular">${esc(m.nim)}</span></td>
                    <td>
                      <div class="cell-primary" style="font-weight:600;">${esc(m.prodi)}</div>
                      <span class="cell-sub">${esc(m.fakultas)}</span>
                    </td>
                    <td>
                      <div>${esc(m.email)}</div>
                      <span class="cell-sub tabular">${esc(m.telepon)}</span>
                    </td>
                    <td>${statusBadge(m.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button class="btn btn-outline btn-icon" data-tooltip="Profil & Riwayat" data-view-member="${m.id}" type="button">${icon('eye')}</button>
                        <button class="btn btn-outline btn-icon" data-tooltip="Edit Anggota" data-edit-member="${m.id}" type="button">${icon('edit-2')}</button>
                        ${getRoleCfg().canDelete ? `<button class="btn btn-outline btn-icon" style="color:var(--danger);" data-tooltip="Hapus Anggota" data-del-member="${m.id}" type="button">${icon('trash-2')}</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `;
    hydrateIcons(page);

    document.getElementById('memberSearchInput').addEventListener('input', (e) => {
      STORE.filters.anggotaSearch = e.target.value;
      renderMembersPage();
      const inp = document.getElementById('memberSearchInput');
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });
    document.getElementById('memberFakFilter').addEventListener('change', (e) => {
      STORE.filters.anggotaFakultas = e.target.value;
      renderMembersPage();
    });
    document.getElementById('memberStatusFilter').addEventListener('change', (e) => {
      STORE.filters.anggotaStatus = e.target.value;
      renderMembersPage();
    });
  }

  // ------------------------------------------------------------------------
  // 10. MANAJEMEN PEMINJAMAN & PENGEMBALIAN
  // ------------------------------------------------------------------------
  function renderLoanPage() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const dueDate = new Date(Date.now() + STORE.settings.lamaPinjamHari * 86400000).toISOString().slice(0, 10);

    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <div class="split-grid">
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Formulir Transaksi Peminjaman</h3>
              <p>Cari anggota dengan NIM/NIDN dan pilih koleksi buku yang tersedia</p>
            </div>
          </div>
          <div class="card-body">
            <form id="loanProcessForm" class="form-grid" novalidate>
              <div class="form-field full">
                <label for="loanNimInput">Cari Anggota (NIM / NIDN / Nama)</label>
                <input id="loanNimInput" list="nimList" placeholder="Ketik NIM, misal 221011400412" required>
                <datalist id="nimList">
                  ${STORE.members.filter((m) => m.status === 'Aktif').map((m) => `<option value="${esc(m.nim)}">${esc(m.nama)} — ${esc(m.prodi)}</option>`).join('')}
                </datalist>
                <span class="form-error">Pilih anggota aktif dengan NIM yang valid.</span>
              </div>

              <div class="form-field full" id="selectedMemberPreview" style="display:none;"></div>

              <div class="form-field full">
                <label for="loanBookInput">Cari Buku (Kode Buku atau Judul)</label>
                <input id="loanBookInput" list="bookCodeList" placeholder="Ketik kode buku, misal BK-TI-001" required>
                <datalist id="bookCodeList">
                  ${STORE.books.filter((b) => b.stokTersedia > 0).map((b) => `<option value="${esc(b.kode)}">${esc(b.judul)} (Stok: ${b.stokTersedia})</option>`).join('')}
                </datalist>
                <span class="form-error">Pilih buku yang masih memiliki stok tersedia.</span>
              </div>

              <div class="form-field full" id="selectedBookPreview" style="display:none;"></div>

              <div class="form-field">
                <label for="loanStartDate">Tanggal Peminjaman</label>
                <input id="loanStartDate" type="date" value="${todayStr}" required>
              </div>
              <div class="form-field">
                <label for="loanDueDate">Tanggal Jatuh Tempo</label>
                <input id="loanDueDate" type="date" value="${dueDate}" required>
              </div>
              <div class="form-field full">
                <label for="loanStatusSelect">Status Transaksi</label>
                <select id="loanStatusSelect">
                  <option value="Dipinjam">Dipinjam (Langsung Diserahkan)</option>
                  <option value="Menunggu Persetujuan">Menunggu Persetujuan</option>
                </select>
              </div>
              <div class="form-field full" style="margin-top:6px;">
                <button class="btn btn-emerald" type="submit">${icon('book-check')} Proses Peminjaman</button>
              </div>
            </form>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Peminjaman Aktif Terbaru</h3>
              <p>Daftar transaksi yang sedang berjalan</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr><th>ID</th><th>Anggota</th><th>Buku</th><th>Jatuh Tempo</th><th>Status</th></tr>
              </thead>
              <tbody>
                ${STORE.loans.filter((l) => l.status !== 'Dikembalikan').map((l) => `
                  <tr>
                    <td><span class="code-chip">${esc(l.id)}</span></td>
                    <td><div class="cell-primary">${esc(l.nama)}</div><span class="cell-sub">${esc(l.nim)}</span></td>
                    <td>${esc(l.judul)}</td>
                    <td class="tabular">${esc(l.jatuhTempo)}</td>
                    <td>${statusBadge(l.status)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
    hydrateIcons(page);

    const findMember = (val) => STORE.members.find((m) => m.nim === val.trim() || m.nama.toLowerCase() === val.trim().toLowerCase());
    const findBook = (val) => STORE.books.find((b) => b.kode === val.trim() || b.judul.toLowerCase() === val.trim().toLowerCase());

    document.getElementById('loanNimInput').addEventListener('input', (e) => {
      const m = findMember(e.target.value);
      const box = document.getElementById('selectedMemberPreview');
      if (m) {
        box.style.display = 'flex';
        box.innerHTML = `<div class="info-summary-box"><strong>${esc(m.nama)} (${esc(m.nim)})</strong><span style="font-size:0.78rem;color:var(--text-secondary);">${esc(m.prodi)} · ${esc(m.fakultas)} · Status: ${esc(m.status)}</span></div>`;
      } else {
        box.style.display = 'none';
      }
    });

    document.getElementById('loanBookInput').addEventListener('input', (e) => {
      const b = findBook(e.target.value);
      const box = document.getElementById('selectedBookPreview');
      if (b) {
        box.style.display = 'flex';
        box.innerHTML = `<div class="info-summary-box"><strong>${esc(b.judul)}</strong><span style="font-size:0.78rem;color:var(--text-secondary);">Kode: ${esc(b.kode)} · Rak: ${esc(b.rak)} · Stok tersedia: <strong>${b.stokTersedia}</strong></span></div>`;
      } else {
        box.style.display = 'none';
      }
    });

    document.getElementById('loanProcessForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const mInput = document.getElementById('loanNimInput');
      const bInput = document.getElementById('loanBookInput');
      const m = findMember(mInput.value);
      const b = findBook(bInput.value);
      mInput.closest('.form-field').classList.toggle('invalid', !m || m.status !== 'Aktif');
      bInput.closest('.form-field').classList.toggle('invalid', !b || b.stokTersedia < 1);
      if (!m || m.status !== 'Aktif' || !b || b.stokTersedia < 1) {
        showToast('Validasi Gagal', 'Periksa NIM anggota aktif dan ketersediaan stok buku.', 'error');
        return;
      }

      const start = document.getElementById('loanStartDate').value;
      const due = document.getElementById('loanDueDate').value;
      const status = document.getElementById('loanStatusSelect').value;
      const newId = `TRX-2026-${1051 + STORE.loans.length}`;
      STORE.loans.unshift({
        id: newId, memberId: m.id, nama: m.nama, nim: m.nim, bookId: b.id, judul: b.judul,
        tglPinjam: start, jatuhTempo: due, tglKembali: null, status
      });
      if (status === 'Dipinjam') b.stokTersedia -= 1;
      addActivity('loan', 'Melakukan Transaksi Peminjaman', `${m.nama} (${m.nim}) meminjam "${b.judul}" (${newId})`);
      pushNotification('Peminjaman Baru Tercatat', `${m.nama} meminjam "${b.judul}" (${newId}).`, 'success');
      saveStore();
      showToast('Peminjaman Berhasil Diproses', `Transaksi ${newId} telah disimpan dan stok diperbarui.`);
      renderLoanPage();
    });
  }

  function renderReturnPage() {
    const activeLoans = STORE.loans.filter((l) => l.status !== 'Dikembalikan');
    const todayStr = new Date().toISOString().slice(0, 10);

    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <div class="split-grid">
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Proses Pengembalian &amp; Perhitungan Denda</h3>
              <p>Pilih transaksi aktif untuk menghitung keterlambatan secara otomatis</p>
            </div>
          </div>
          <div class="card-body">
            <form id="returnForm" class="form-grid">
              <div class="form-field full">
                <label for="returnLoanSelect">Cari / Pilih Transaksi Peminjaman</label>
                <select id="returnLoanSelect" required>
                  <option value="">-- Pilih Transaksi Aktif --</option>
                  ${activeLoans.map((l) => `<option value="${esc(l.id)}">${esc(l.id)} · ${esc(l.nama)} (${esc(l.nim)}) — ${esc(l.judul)}</option>`).join('')}
                </select>
              </div>
              <div class="form-field full">
                <label for="returnDateInput">Tanggal Pengembalian</label>
                <input id="returnDateInput" type="date" value="${todayStr}" required>
              </div>
              <div class="form-field full" id="returnCalcBox">
                <div class="empty-state" style="padding:20px;">
                  <p>Pilih transaksi di atas untuk menampilkan detail anggota, buku, serta kalkulasi keterlambatan &amp; denda.</p>
                </div>
              </div>
              <div class="form-field full">
                <button class="btn btn-emerald" id="confirmReturnBtn" type="submit" disabled>${icon('check')} Konfirmasi Pengembalian</button>
              </div>
            </form>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Daftar Peminjaman Jatuh Tempo / Terlambat</h3>
              <p>Tarif denda keterlambatan: ${formatRupiah(STORE.settings.dendaPerHari)} / hari</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID</th><th>Anggota</th><th>Buku</th><th>Batas Kembali</th><th>Status</th></tr></thead>
              <tbody>
                ${activeLoans.map((l) => `
                  <tr>
                    <td><span class="code-chip">${esc(l.id)}</span></td>
                    <td><div class="cell-primary">${esc(l.nama)}</div><span class="cell-sub">${esc(l.nim)}</span></td>
                    <td>${esc(l.judul)}</td>
                    <td class="tabular">${esc(l.jatuhTempo)}</td>
                    <td>${statusBadge(l.status)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
    hydrateIcons(page);

    const sel = document.getElementById('returnLoanSelect');
    const dateInp = document.getElementById('returnDateInput');
    const calcBox = document.getElementById('returnCalcBox');
    const submitBtn = document.getElementById('confirmReturnBtn');

    const updateCalc = () => {
      const loan = STORE.loans.find((l) => l.id === sel.value);
      if (!loan) {
        submitBtn.disabled = true;
        return;
      }
      submitBtn.disabled = false;
      const due = new Date(loan.jatuhTempo);
      const ret = new Date(dateInp.value || todayStr);
      const diffDays = Math.max(0, Math.floor((ret - due) / 86400000));
      const fine = diffDays * STORE.settings.dendaPerHari;

      calcBox.innerHTML = `
        <div class="info-summary-box" style="margin-bottom:10px;">
          <strong>${esc(loan.judul)}</strong>
          <span style="font-size:0.8rem;color:var(--text-secondary);">Peminjam: ${esc(loan.nama)} (${esc(loan.nim)})</span>
          <span style="font-size:0.8rem;color:var(--text-secondary);">Pinjam: ${esc(loan.tglPinjam)} · Jatuh Tempo: ${esc(loan.jatuhTempo)}</span>
        </div>
        <div class="fine-box">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.82rem;font-weight:600;">Keterlambatan</span>
            <strong class="tabular" style="color:${diffDays > 0 ? 'var(--danger)' : 'var(--primary)'};">${diffDays} hari</strong>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
            <span style="font-size:0.82rem;font-weight:600;">Total Denda</span>
            <strong class="tabular" style="font-size:1.05rem;color:var(--text-primary);">${formatRupiah(fine)}</strong>
          </div>
        </div>
      `;
    };

    sel.addEventListener('change', updateCalc);
    dateInp.addEventListener('change', updateCalc);

    document.getElementById('returnForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const res = processReturnLoan(sel.value, dateInp.value || todayStr);
      if (!res) return;
      showToast('Pengembalian Dikonfirmasi', `Buku "${res.loan.judul}" telah kembali ke stok rak${res.fine > 0 ? ` dengan denda ${formatRupiah(res.fine)}` : ''}.`);
      renderReturnPage();
    });
  }

  // ------------------------------------------------------------------------
  // 11. MANAJEMEN KATEGORI, LAPORAN & HALAMAN PENDUKUNG LAINNYA
  // ------------------------------------------------------------------------
  function renderCategoriesPage() {
    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <div class="card" style="padding:18px 22px;display:flex;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div>
          <h3 style="margin:0;font-size:1rem;">Kategori Koleksi Buku UNPAM</h3>
          <p style="margin:3px 0 0;font-size:0.8rem;color:var(--text-secondary);">Pengelompokan buku berdasarkan rumpun ilmu dan program studi</p>
        </div>
        <button class="btn btn-emerald" type="button" data-action="modal-add-category">${icon('plus')} Tambah Kategori</button>
      </div>

      <section class="category-grid">
        ${STORE.categories.map((c) => `
          <article class="category-card">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="width:12px;height:36px;border-radius:6px;background:${esc(c.warna)};display:inline-block;"></span>
                <div>
                  <span class="code-chip">${esc(c.kode)}</span>
                  <h4 style="margin:4px 0 0;font-size:0.98rem;">${esc(c.nama)}</h4>
                </div>
              </div>
              <div class="row-actions">
                <button class="btn btn-outline btn-icon" data-tooltip="Edit" data-edit-cat="${c.id}" type="button">${icon('edit-2')}</button>
                <button class="btn btn-outline btn-icon" style="color:var(--danger);" data-tooltip="Hapus" data-del-cat="${c.id}" type="button">${icon('trash-2')}</button>
              </div>
            </div>
            <p style="margin:0;font-size:0.8rem;color:var(--text-secondary);line-height:1.5;">${esc(c.deskripsi)}</p>
            <div style="margin-top:auto;padding-top:10px;border-top:1px dashed var(--border);display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.76rem;color:var(--text-secondary);">Jumlah Koleksi</span>
              <strong class="tabular" style="font-size:1.05rem;color:var(--primary);">${formatNumber(c.koleksi)} buku</strong>
            </div>
          </article>
        `).join('')}
      </section>
    `;
    hydrateIcons(page);
  }

  function renderReportsPage() {
    const tabs = [
      { key: 'peminjaman', label: 'Laporan Peminjaman' },
      { key: 'pengembalian', label: 'Laporan Pengembalian' },
      { key: 'populer', label: 'Buku Terpopuler' },
      { key: 'anggota', label: 'Anggota Paling Aktif' },
      { key: 'stok', label: 'Stok Koleksi' }
    ];

    let tableHtml = '';
    if (STORE.reportTab === 'peminjaman' || STORE.reportTab === 'pengembalian') {
      const list = STORE.reportTab === 'peminjaman'
        ? STORE.loans
        : STORE.loans.filter((l) => l.status === 'Dikembalikan');
      tableHtml = `
        <table class="data-table" id="reportExportTable">
          <thead><tr><th>ID Transaksi</th><th>Nama Anggota</th><th>NIM</th><th>Judul Buku</th><th>Tgl Pinjam</th><th>Tgl Kembali</th><th>Status</th></tr></thead>
          <tbody>
            ${list.map((l) => `
              <tr>
                <td><span class="code-chip">${esc(l.id)}</span></td>
                <td>${esc(l.nama)}</td>
                <td class="tabular">${esc(l.nim)}</td>
                <td>${esc(l.judul)}</td>
                <td class="tabular">${esc(l.tglPinjam)}</td>
                <td class="tabular">${esc(l.tglKembali || '-')}</td>
                <td>${statusBadge(l.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else if (STORE.reportTab === 'populer') {
      const sorted = [...STORE.books].sort((a, b) => b.dipinjamCount - a.dipinjamCount);
      tableHtml = `
        <table class="data-table" id="reportExportTable">
          <thead><tr><th>Peringkat</th><th>Kode Buku</th><th>Judul Buku</th><th>Kategori</th><th>Total Dipinjam</th><th>Stok Saat Ini</th></tr></thead>
          <tbody>
            ${sorted.map((b, idx) => `
              <tr>
                <td><span class="badge badge-gold">#${idx + 1}</span></td>
                <td><span class="code-chip">${esc(b.kode)}</span></td>
                <td><span class="cell-primary">${esc(b.judul)}</span></td>
                <td>${esc(b.kategori)}</td>
                <td class="tabular"><strong>${b.dipinjamCount}</strong> kali</td>
                <td class="tabular">${b.stokTersedia} / ${b.stokTotal}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else if (STORE.reportTab === 'anggota') {
      tableHtml = `
        <table class="data-table" id="reportExportTable">
          <thead><tr><th>NIM / NIDN</th><th>Nama Anggota</th><th>Program Studi</th><th>Fakultas</th><th>Total Pinjaman</th><th>Status</th></tr></thead>
          <tbody>
            ${STORE.members.map((m, idx) => `
              <tr>
                <td><span class="code-chip">${esc(m.nim)}</span></td>
                <td><span class="cell-primary">${esc(m.nama)}</span></td>
                <td>${esc(m.prodi)}</td>
                <td>${esc(m.fakultas)}</td>
                <td class="tabular"><strong>${18 - idx * 2}</strong> transaksi</td>
                <td>${statusBadge(m.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else {
      tableHtml = `
        <table class="data-table" id="reportExportTable">
          <thead><tr><th>Kode</th><th>Judul Buku</th><th>Rak</th><th>Total</th><th>Tersedia</th><th>Rusak / Hilang</th></tr></thead>
          <tbody>
            ${STORE.books.map((b) => `
              <tr>
                <td><span class="code-chip">${esc(b.kode)}</span></td>
                <td><span class="cell-primary">${esc(b.judul)}</span></td>
                <td>${esc(b.rak)}</td>
                <td class="tabular">${b.stokTotal}</td>
                <td class="tabular"><strong>${b.stokTersedia}</strong></td>
                <td class="tabular">${b.rusak} rusak / ${b.hilang} hilang</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h3>Pusat Laporan Perpustakaan UNPAM</h3>
            <p>Filter periode laporan dan ekspor ke format PDF atau Excel (CSV)</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="exportExcelBtn" class="btn btn-outline btn-sm" type="button">${icon('file-spreadsheet')} Export Excel</button>
            <button id="exportPdfBtn" class="btn btn-primary btn-sm" type="button">${icon('printer')} Export PDF</button>
          </div>
        </div>
        <div class="table-toolbar">
          <div class="segmented-control" style="flex-wrap:wrap;">
            ${tabs.map((t) => `<button class="seg-btn ${STORE.reportTab === t.key ? 'active' : ''}" data-rtab="${t.key}" type="button">${t.label}</button>`).join('')}
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <input type="date" class="input-control" value="2026-11-01" aria-label="Tanggal Awal">
            <span style="font-size:0.8rem;color:var(--text-secondary);">s/d</span>
            <input type="date" class="input-control" value="2026-12-03" aria-label="Tanggal Akhir">
          </div>
        </div>
        <div class="table-scroll">${tableHtml}</div>
      </section>
    `;
    hydrateIcons(page);

    page.querySelectorAll('[data-rtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STORE.reportTab = btn.dataset.rtab;
        renderReportsPage();
      });
    });

    document.getElementById('exportExcelBtn').addEventListener('click', () => {
      const table = document.getElementById('reportExportTable');
      const rows = [...table.querySelectorAll('tr')].map((tr) =>
        [...tr.children].map((td) => `"${td.innerText.replace(/"/g, '""').replace(/\s+/g, ' ').trim()}"`).join(',')
      ).join('\n');
      const blob = new Blob([rows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `laporan-perpus-unpam-${STORE.reportTab}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Export Excel Berhasil', `Berkas laporan-${STORE.reportTab}.csv telah diunduh.`);
    });

    document.getElementById('exportPdfBtn').addEventListener('click', () => {
      window.print();
      showToast('Siap Cetak / PDF', 'Dialog cetak PDF browser telah dibuka.');
    });
  }

  function renderSecondaryPage(pageKey) {
    const page = document.getElementById('pageContent');
    if (pageKey === 'riwayat' || pageKey === 'perpanjangan') {
      const isExtend = pageKey === 'perpanjangan';
      const rows = isExtend ? STORE.loans.filter((l) => l.status === 'Dipinjam' || l.status === 'Terlambat') : STORE.loans;
      page.innerHTML = `
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>${isExtend ? 'Perpanjangan Masa Peminjaman' : 'Riwayat Seluruh Transaksi'}</h3>
              <p>${isExtend ? 'Perpanjang batas pengembalian +7 hari untuk transaksi aktif' : 'Arsip lengkap peminjaman dan pengembalian buku'}</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID Transaksi</th><th>Anggota</th><th>Judul Buku</th><th>Tgl Pinjam</th><th>Batas Kembali</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${rows.map((l) => `
                  <tr>
                    <td><span class="code-chip">${esc(l.id)}</span></td>
                    <td><div class="cell-primary">${esc(l.nama)}</div><span class="cell-sub">${esc(l.nim)}</span></td>
                    <td>${esc(l.judul)}</td>
                    <td class="tabular">${esc(l.tglPinjam)}</td>
                    <td class="tabular">${esc(l.jatuhTempo)}</td>
                    <td>${statusBadge(l.status)}</td>
                    <td>
                      ${isExtend
                        ? `<button class="btn btn-emerald btn-sm" data-extend-loan="${esc(l.id)}" type="button">+7 Hari</button>`
                        : `<button class="btn btn-outline btn-icon" data-view-loan="${esc(l.id)}" type="button">${icon('eye')}</button>`}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
      hydrateIcons(page);
      page.querySelectorAll('[data-extend-loan]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const loan = STORE.loans.find((x) => x.id === btn.dataset.extendLoan);
          if (!loan) return;
          const next = new Date(new Date(loan.jatuhTempo).getTime() + 7 * 86400000).toISOString().slice(0, 10);
          loan.jatuhTempo = next;
          if (loan.status === 'Terlambat') loan.status = 'Dipinjam';
          addActivity('loan', 'Perpanjangan Peminjaman', `${loan.id} diperpanjang hingga ${next}.`);
          saveStore();
          showToast('Perpanjangan Disimpan', `Jatuh tempo ${loan.id} diperpanjang hingga ${next}.`);
          renderSecondaryPage('perpanjangan');
        });
      });
      return;
    }

    if (pageKey === 'reservasi') {
      page.innerHTML = `
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Antrean Reservasi Buku</h3>
              <p>Persetujuan &amp; penyerahan koleksi reservasi mahasiswa dan dosen UNPAM</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID Reservasi</th><th>Pemohon</th><th>Judul Buku</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${STORE.reservations.map((r) => `
                  <tr>
                    <td><span class="code-chip">${esc(r.id)}</span></td>
                    <td><div class="cell-primary">${esc(r.nama)}</div><span class="cell-sub">${esc(r.nim)}</span></td>
                    <td><div>${esc(r.judul)}</div><span class="cell-sub">${esc(r.kode)}</span></td>
                    <td class="tabular">${esc(r.tanggal)}</td>
                    <td>${statusBadge(r.status)}</td>
                    <td>
                      <div class="row-actions">
                        ${r.status === 'Menunggu' ? `<button class="btn btn-emerald btn-sm" data-approve-rsv="${esc(r.id)}" type="button">Setujui</button><button class="btn btn-outline btn-sm" style="color:var(--danger);" data-reject-rsv="${esc(r.id)}" type="button">Tolak</button>` : ''}
                        ${r.status === 'Siap Diambil' ? `<button class="btn btn-primary btn-sm" data-convert-rsv="${esc(r.id)}" type="button">Serahkan Buku</button>` : ''}
                        ${r.status === 'Selesai' || r.status === 'Ditolak' ? '—' : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
      hydrateIcons(page);
      page.querySelectorAll('[data-approve-rsv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const r = STORE.reservations.find((x) => x.id === btn.dataset.approveRsv);
          if (r) {
            r.status = 'Siap Diambil';
            addActivity('loan', 'Menyetujui Reservasi', `${r.id} (${r.judul}) untuk ${r.nama} ditandai Siap Diambil.`);
            pushNotification('Reservasi Disetujui', `${r.judul} siap diambil oleh ${r.nama}.`, 'success');
            saveStore();
          }
          showToast('Reservasi Disetujui', `Buku ${r.kode} ditandai Siap Diambil oleh ${r.nama}.`);
          renderSecondaryPage('reservasi');
        });
      });
      return;
    }

    if (pageKey === 'rak') {
      page.innerHTML = `
        <section class="category-grid">
          ${STORE.racks.map((r) => {
            const pct = Math.round((r.terisi / r.kapasitas) * 100);
            return `
              <article class="category-card">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="code-chip">${esc(r.kode)}</span>
                  <span class="badge badge-aktif">${pct}% Terisi</span>
                </div>
                <div>
                  <h4 style="margin:0;font-size:0.96rem;">${esc(r.kategori)}</h4>
                  <p style="margin:4px 0 0;font-size:0.79rem;color:var(--text-secondary);">${esc(r.lokasi)}</p>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
                <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-secondary);">
                  <span>Terisi: <strong class="tabular">${formatNumber(r.terisi)}</strong></span>
                  <span>Kapasitas: <strong class="tabular">${formatNumber(r.kapasitas)}</strong></span>
                </div>
              </article>
            `;
          }).join('')}
        </section>
      `;
      return;
    }

    if (pageKey === 'denda') {
      page.innerHTML = `
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Manajemen Denda Keterlambatan</h3>
              <p>Monitoring tagihan denda pengembalian melewati batas jatuh tempo</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID Denda</th><th>Transaksi</th><th>Anggota</th><th>Buku</th><th>Keterlambatan</th><th>Nominal</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${STORE.fines.map((f) => `
                  <tr>
                    <td><span class="code-chip">${esc(f.id)}</span></td>
                    <td><span class="code-chip">${esc(f.trxId)}</span></td>
                    <td><div class="cell-primary">${esc(f.nama)}</div><span class="cell-sub">${esc(f.nim)}</span></td>
                    <td>${esc(f.buku)}</td>
                    <td class="tabular">${f.terlambatHari} hari</td>
                    <td class="tabular"><strong>${formatRupiah(f.total)}</strong></td>
                    <td>${statusBadge(f.status)}</td>
                    <td>${f.status === 'Belum Lunas' ? `<button class="btn btn-emerald btn-sm" data-pay-fine="${esc(f.id)}" type="button">Tandai Lunas</button>` : '—'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
      page.querySelectorAll('[data-pay-fine]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const f = STORE.fines.find((x) => x.id === btn.dataset.payFine);
          if (f) {
            f.status = 'Lunas';
            addActivity('stock', 'Pelunasan Denda', `${f.id} oleh ${f.nama} sebesar ${formatRupiah(f.total)} dilunasi.`);
            saveStore();
          }
          showToast('Pembayaran Denda Tercatat', `${f.id} sebesar ${formatRupiah(f.total)} dinyatakan Lunas.`);
          renderSecondaryPage('denda');
        });
      });
      return;
    }

    if (pageKey === 'stok-inventaris') {
      page.innerHTML = `
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Audit Stok &amp; Inventaris Eksemplar</h3>
              <p>Penyesuaian stok cepat terhubung langsung dengan Katalog dan Dashboard</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Kode</th><th>Judul Buku</th><th>Rak</th><th>Total</th><th>Tersedia</th><th>Rusak / Hilang</th><th>Sesuaikan Stok</th></tr></thead>
              <tbody>
                ${STORE.books.map((b) => `
                  <tr>
                    <td><span class="code-chip">${esc(b.kode)}</span></td>
                    <td><span class="cell-primary">${esc(b.judul)}</span></td>
                    <td><span class="code-chip">${esc(b.rak)}</span></td>
                    <td class="tabular"><strong>${b.stokTotal}</strong></td>
                    <td class="tabular"><strong>${b.stokTersedia}</strong></td>
                    <td class="tabular">${b.rusak} / ${b.hilang}</td>
                    <td>
                      <div class="row-actions">
                        <button class="btn btn-outline btn-sm" data-stock-delta="-1" data-book-id="${b.id}" type="button">-1</button>
                        <button class="btn btn-emerald btn-sm" data-stock-delta="1" data-book-id="${b.id}" type="button">+1</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
      page.querySelectorAll('[data-stock-delta]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const b = STORE.books.find((x) => x.id === Number(btn.dataset.bookId));
          const delta = Number(btn.dataset.stockDelta);
          if (!b) return;
          if (b.stokTersedia + delta < 0 || b.stokTotal + delta < 1) {
            showToast('Tidak Dapat Dikurangi', 'Stok tersedia tidak boleh kurang dari 0.', 'error');
            return;
          }
          b.stokTotal += delta;
          b.stokTersedia += delta;
          addActivity('stock', 'Memperbarui Stok Buku', `Stok "${b.judul}" disesuaikan (${delta > 0 ? '+1' : '-1'} eks).`);
          saveStore();
          showToast('Stok Diperbarui', `${b.kode}: tersedia ${b.stokTersedia} / ${b.stokTotal} eks.`);
          renderSecondaryPage('stok-inventaris');
        });
      });
      return;
    }

    if (pageKey === 'pengadaan') {
      page.innerHTML = `
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Usulan &amp; Pengadaan Koleksi Baru</h3>
              <p>Persetujuan usulan pengadaan buku dari program studi UNPAM</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID Pengadaan</th><th>Judul Usulan</th><th>Penerbit</th><th>Qty</th><th>Estimasi Biaya</th><th>Pemohon</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${STORE.procurements.map((p) => `
                  <tr>
                    <td><span class="code-chip">${esc(p.id)}</span></td>
                    <td><span class="cell-primary">${esc(p.judul)}</span></td>
                    <td>${esc(p.penerbit)}</td>
                    <td class="tabular">${p.qty} eks</td>
                    <td class="tabular">${formatRupiah(p.estimasi)}</td>
                    <td>${esc(p.pemohon)}</td>
                    <td>${statusBadge(p.status)}</td>
                    <td>${p.status !== 'Disetujui' ? `<button class="btn btn-emerald btn-sm" data-approve-proc="${esc(p.id)}" type="button">Setujui</button>` : '—'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
      page.querySelectorAll('[data-approve-proc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = STORE.procurements.find((x) => x.id === btn.dataset.approveProc);
          if (p) {
            p.status = 'Disetujui';
            addActivity('book', 'Menyetujui Pengadaan', `${p.id} (${p.judul}, ${p.qty} eks) disetujui.`);
            saveStore();
          }
          showToast('Pengadaan Disetujui', `Usulan ${p.id} telah disetujui.`);
          renderSecondaryPage('pengadaan');
        });
      });
      return;
    }

    if (pageKey === 'pengaturan') {
      page.innerHTML = `
        <section class="card">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Pengaturan Sistem Perpustakaan UNPAM</h3>
              <p>Konfigurasi aturan sirkulasi, tarif denda, dan tahun akademik aktif</p>
            </div>
            <button id="resetDemoBtn" class="btn btn-outline btn-sm" type="button">${icon('rotate-ccw')} Reset Data Demo</button>
          </div>
          <div class="card-body">
            <form id="settingsForm" class="form-grid" style="max-width:720px;">
              <div class="form-field full">
                <label>Nama Instansi Perpustakaan</label>
                <input id="setNama" value="${esc(STORE.settings.namaInstansi)}" required>
              </div>
              <div class="form-field">
                <label>Tahun Akademik Aktif</label>
                <input id="setTahun" value="${esc(STORE.settings.tahunAkademik)}" required>
              </div>
              <div class="form-field">
                <label>Jam Operasional Layanan</label>
                <input id="setJam" value="${esc(STORE.settings.jamOperasional)}" required>
              </div>
              <div class="form-field">
                <label>Maksimal Durasi Pinjam (Hari)</label>
                <input id="setHari" type="number" min="1" max="30" value="${STORE.settings.lamaPinjamHari}" required>
              </div>
              <div class="form-field">
                <label>Tarif Denda Keterlambatan (Rp / Hari)</label>
                <input id="setDenda" type="number" min="500" step="500" value="${STORE.settings.dendaPerHari}" required>
              </div>
              <div class="form-field full" style="margin-top:6px;">
                <button class="btn btn-emerald" type="submit">${icon('check')} Simpan Pengaturan</button>
              </div>
            </form>
          </div>
        </section>
      `;
      hydrateIcons(page);
      document.getElementById('resetDemoBtn').addEventListener('click', () => {
        confirmDialog({
          title: 'Reset Data Demo',
          message: 'Seluruh transaksi, reservasi, buku, dan anggota akan dikembalikan ke data awal demo?',
          confirmLabel: 'Ya, Reset Data',
          onConfirm: () => {
            resetStoreToDefaults();
            showToast('Data Demo Direset', 'Seluruh data kembali ke kondisi awal.');
            navigateTo(STORE.currentPage);
          }
        });
      });
      document.getElementById('settingsForm').addEventListener('submit', (e) => {
        e.preventDefault();
        STORE.settings.namaInstansi = document.getElementById('setNama').value.trim();
        STORE.settings.tahunAkademik = document.getElementById('setTahun').value.trim();
        STORE.settings.jamOperasional = document.getElementById('setJam').value.trim();
        STORE.settings.lamaPinjamHari = Number(document.getElementById('setHari').value) || 7;
        STORE.settings.dendaPerHari = Number(document.getElementById('setDenda').value) || 2000;
        saveStore();
        showToast('Pengaturan Disimpan', 'Konfigurasi operasional perpustakaan telah diperbarui.');
      });
      return;
    }

    // Petugas, Penerbit & Penulis, Stok & Inventaris, Pengadaan, Pengguna, Koleksi Digital
    const fallbackMap = {
      petugas: {
        title: 'Data Petugas & Pustakawan UNPAM',
        cols: ['NIP', 'Nama Petugas', 'Jabatan', 'Unit Kampus', 'Jadwal Shift', 'Status'],
        rows: STORE.staff.map((s) => [s.nip, s.nama, s.jabatan, s.unit, s.shift, statusBadge(s.status)])
      },
      'penerbit-penulis': {
        title: 'Direktori Penerbit & Penulis Koleksi',
        cols: ['Kode Buku', 'Penulis', 'Penerbit', 'Kategori', 'Tahun'],
        rows: STORE.books.map((b) => [b.kode, b.penulis, b.penerbit, b.kategori, b.tahun])
      },
      'stok-inventaris': {
        title: 'Audit Stok & Inventaris Eksemplar',
        cols: ['Kode', 'Judul Buku', 'Rak', 'Total', 'Tersedia', 'Rusak', 'Hilang'],
        rows: STORE.books.map((b) => [b.kode, b.judul, b.rak, b.stokTotal, b.stokTersedia, b.rusak, b.hilang])
      },
      pengadaan: {
        title: 'Usulan & Pengadaan Koleksi Baru',
        cols: ['ID Pengadaan', 'Judul Usulan', 'Penerbit', 'Qty', 'Estimasi Biaya', 'Pemohon', 'Status'],
        rows: STORE.procurements.map((p) => [p.id, p.judul, p.penerbit, p.qty, formatRupiah(p.estimasi), p.pemohon, statusBadge(p.status)])
      },
      pengguna: {
        title: 'Manajemen Pengguna & Peran Sistem',
        cols: ['NIP / ID', 'Nama Pengguna', 'Peran Akses', 'Unit Kampus', 'Status'],
        rows: STORE.staff.map((s) => [s.nip, s.nama, s.jabatan, s.unit, statusBadge(s.status)])
      },
      'katalog-digital': {
        title: 'Koleksi Referensi, Jurnal & Skripsi UNPAM',
        cols: ['Kode', 'Judul Referensi', 'Penulis', 'Kategori', 'Status'],
        rows: STORE.books.slice(4).map((b) => [b.kode, b.judul, b.penulis, b.kategori, statusBadge('Tersedia')])
      }
    };

    const cfg = fallbackMap[pageKey] || fallbackMap.petugas;
    page.innerHTML = `
      <section class="card">
        <div class="card-header">
          <div class="card-title-group">
            <h3>${esc(cfg.title)}</h3>
            <p>Data terstruktur siap integrasi modul PHP &amp; MySQL</p>
          </div>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr>${cfg.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
            <tbody>
              ${cfg.rows.map((r) => `<tr>${r.map((cell, i) => `<td>${i === 0 ? `<span class="code-chip">${cell}</span>` : cell}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderPaginationBar(key, current, totalPages, totalItems) {
    return `
      <div class="table-footer">
        <span>Menampilkan halaman <strong>${current}</strong> dari <strong>${totalPages}</strong> (${totalItems} data)</span>
        <div class="pagination">
          <button class="page-btn" data-page-key="${key}" data-page-go="${current - 1}" ${current <= 1 ? 'disabled' : ''} type="button">Sebelumnya</button>
          ${Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => `
            <button class="page-btn ${p === current ? 'active' : ''}" data-page-key="${key}" data-page-go="${p}" type="button">${p}</button>
          `).join('')}
          <button class="page-btn" data-page-key="${key}" data-page-go="${current + 1}" ${current >= totalPages ? 'disabled' : ''} type="button">Berikutnya</button>
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------------------
  // 12. MODALS FOR BOOK, MEMBER, CATEGORY & DETAIL VIEWS
  // ------------------------------------------------------------------------
  function openBookFormModal(book = null) {
    let uploadedCover = book?.coverImage || '';
    openModal({
      title: book ? 'Edit Data Buku' : 'Tambah Koleksi Buku Baru',
      bodyHtml: `
        <form id="bookModalForm" class="form-grid" novalidate>
          <div class="form-field full">
            <label>Upload Cover Buku (Opsional)</label>
            <div class="cover-upload-box">
              <div class="cover-preview-box" id="coverPreviewBox">
                ${uploadedCover ? `<img src="${esc(uploadedCover)}" alt="Preview">` : 'COVER'}
              </div>
              <div style="flex:1;">
                <input id="bookCoverInput" type="file" accept="image/*" style="border:0;padding:0;font-size:0.8rem;">
                <span style="font-size:0.74rem;color:var(--text-secondary);">Format JPG/PNG/WebP. Pratinjau otomatis sebelum disimpan.</span>
              </div>
            </div>
          </div>
          <div class="form-field">
            <label for="fBookKode">Kode Buku *</label>
            <input id="fBookKode" value="${esc(book?.kode || `BK-TI-0${STORE.books.length + 11}`)}" required>
            <span class="form-error">Kode buku wajib diisi.</span>
          </div>
          <div class="form-field">
            <label for="fBookIsbn">ISBN *</label>
            <input id="fBookIsbn" value="${esc(book?.isbn || '978-623-000-000-0')}" required>
            <span class="form-error">ISBN wajib diisi.</span>
          </div>
          <div class="form-field full">
            <label for="fBookJudul">Judul Buku *</label>
            <input id="fBookJudul" value="${esc(book?.judul || '')}" placeholder="Contoh: Rekayasa Perangkat Lunak" required>
            <span class="form-error">Judul buku wajib diisi.</span>
          </div>
          <div class="form-field">
            <label for="fBookPenulis">Penulis *</label>
            <input id="fBookPenulis" value="${esc(book?.penulis || '')}" placeholder="Nama lengkap penulis" required>
            <span class="form-error">Nama penulis wajib diisi.</span>
          </div>
          <div class="form-field">
            <label for="fBookPenerbit">Penerbit</label>
            <input id="fBookPenerbit" value="${esc(book?.penerbit || 'UNPAM Press')}">
          </div>
          <div class="form-field">
            <label for="fBookKategori">Kategori *</label>
            <select id="fBookKategori">
              ${STORE.categories.map((c) => `<option value="${esc(c.nama)}" ${book?.kategori === c.nama ? 'selected' : ''}>${esc(c.nama)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="fBookRak">Lokasi Rak *</label>
            <select id="fBookRak">
              ${STORE.racks.map((r) => `<option value="${esc(r.kode)}" ${book?.rak === r.kode ? 'selected' : ''}>${esc(r.kode)} (${esc(r.lokasi)})</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="fBookTahun">Tahun Terbit</label>
            <input id="fBookTahun" type="number" min="1980" max="2027" value="${esc(book?.tahun || 2026)}">
          </div>
          <div class="form-field">
            <label for="fBookStok">Jumlah Stok Total *</label>
            <input id="fBookStok" type="number" min="1" max="500" value="${esc(book?.stokTotal || 5)}" required>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-outline" type="button" id="cancelBookModal">Batal</button>
        <button class="btn btn-emerald" type="button" id="saveBookModal">${icon('check')} Simpan Buku</button>
      `
    });

    document.getElementById('bookCoverInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        uploadedCover = reader.result;
        document.getElementById('coverPreviewBox').innerHTML = `<img src="${uploadedCover}" alt="Preview">`;
      };
      reader.readAsDataURL(file);
    });
    document.getElementById('cancelBookModal').addEventListener('click', closeModal);
    document.getElementById('saveBookModal').addEventListener('click', () => {
      const judulEl = document.getElementById('fBookJudul');
      const penulisEl = document.getElementById('fBookPenulis');
      const kode = document.getElementById('fBookKode').value.trim();
      const isbn = document.getElementById('fBookIsbn').value.trim();
      const judul = judulEl.value.trim();
      const penulis = penulisEl.value.trim();
      judulEl.closest('.form-field').classList.toggle('invalid', !judul);
      penulisEl.closest('.form-field').classList.toggle('invalid', !penulis);
      if (!judul || !penulis || !kode) {
        showToast('Lengkapi Data Wajib', 'Kode, judul, dan penulis buku tidak boleh kosong.', 'error');
        return;
      }

      const stokTotal = Math.max(1, Number(document.getElementById('fBookStok').value) || 1);
      const payload = {
        kode,
        isbn,
        judul,
        penulis,
        penerbit: document.getElementById('fBookPenerbit').value.trim() || 'UNPAM Press',
        kategori: document.getElementById('fBookKategori').value,
        rak: document.getElementById('fBookRak').value,
        tahun: Number(document.getElementById('fBookTahun').value) || 2026,
        stokTotal,
        coverImage: uploadedCover
      };

      if (book) {
        const borrowed = book.stokTotal - book.stokTersedia;
        Object.assign(book, payload, { stokTersedia: Math.max(0, stokTotal - borrowed) });
        addActivity('stock', 'Memperbarui Data Buku', `Data koleksi "${judul}" (${kode}) diperbarui.`);
        showToast('Perubahan Disimpan', `Buku "${judul}" berhasil diperbarui.`);
      } else {
        STORE.books.unshift({
          id: Date.now(), ...payload, stokTersedia: stokTotal, rusak: 0, hilang: 0, dipinjamCount: 0, coverColor: '#14532D'
        });
        addActivity('book', 'Menambahkan Buku Baru', `Admin menambahkan "${judul}" (${stokTotal} eks).`);
        showToast('Buku Ditambahkan', `"${judul}" kini tersedia di katalog perpustakaan.`);
      }
      saveStore();
      closeModal();
      navigateTo(STORE.currentPage);
    });
  }

  function openMemberFormModal(member = null) {
    openModal({
      title: member ? 'Edit Data Anggota' : 'Registrasi Anggota Baru',
      bodyHtml: `
        <form class="form-grid" novalidate>
          <div class="form-field">
            <label for="fMemNim">NIM / NIDN *</label>
            <input id="fMemNim" value="${esc(member?.nim || '')}" placeholder="Contoh: 241011400123" required>
            <span class="form-error">NIM/NIDN wajib diisi.</span>
          </div>
          <div class="form-field">
            <label for="fMemNama">Nama Lengkap *</label>
            <input id="fMemNama" value="${esc(member?.nama || '')}" placeholder="Nama mahasiswa/dosen" required>
            <span class="form-error">Nama wajib diisi.</span>
          </div>
          <div class="form-field">
            <label for="fMemProdi">Program Studi *</label>
            <input id="fMemProdi" value="${esc(member?.prodi || 'Teknik Informatika')}" required>
          </div>
          <div class="form-field">
            <label for="fMemFak">Fakultas *</label>
            <select id="fMemFak">
              ${['Ilmu Komputer', 'Ekonomi & Bisnis', 'Hukum', 'Keguruan & Ilmu Pendidikan', 'Teknik', 'Sastra'].map((f) => `<option value="${f}" ${member?.fakultas === f ? 'selected' : ''}>${f}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="fMemEmail">Email UNPAM *</label>
            <input id="fMemEmail" type="email" value="${esc(member?.email || '')}" placeholder="nama@student.unpam.ac.id" required>
          </div>
          <div class="form-field">
            <label for="fMemTelp">Nomor Telepon *</label>
            <input id="fMemTelp" value="${esc(member?.telepon || '')}" placeholder="0812-xxxx-xxxx" required>
          </div>
          <div class="form-field">
            <label for="fMemPeran">Jenis Anggota</label>
            <select id="fMemPeran">
              <option value="Mahasiswa" ${member?.peran === 'Mahasiswa' ? 'selected' : ''}>Mahasiswa</option>
              <option value="Dosen" ${member?.peran === 'Dosen' ? 'selected' : ''}>Dosen</option>
            </select>
          </div>
          <div class="form-field">
            <label for="fMemStatus">Status Keanggotaan</label>
            <select id="fMemStatus">
              <option value="Aktif" ${member?.status === 'Aktif' ? 'selected' : ''}>Aktif</option>
              <option value="Nonaktif" ${member?.status === 'Nonaktif' ? 'selected' : ''}>Nonaktif</option>
            </select>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-outline" type="button" id="cancelMemModal">Batal</button>
        <button class="btn btn-emerald" type="button" id="saveMemModal">${icon('check')} Simpan Anggota</button>
      `
    });
    document.getElementById('cancelMemModal').addEventListener('click', closeModal);
    document.getElementById('saveMemModal').addEventListener('click', () => {
      const nimEl = document.getElementById('fMemNim');
      const namaEl = document.getElementById('fMemNama');
      const nim = nimEl.value.trim();
      const nama = namaEl.value.trim();
      nimEl.closest('.form-field').classList.toggle('invalid', !nim);
      namaEl.closest('.form-field').classList.toggle('invalid', !nama);
      if (!nim || !nama) {
        showToast('Validasi Gagal', 'NIM/NIDN dan nama anggota wajib diisi.', 'error');
        return;
      }
      const payload = {
        nim,
        nama,
        prodi: document.getElementById('fMemProdi').value.trim(),
        fakultas: document.getElementById('fMemFak').value,
        email: document.getElementById('fMemEmail').value.trim() || `${nim}@student.unpam.ac.id`,
        telepon: document.getElementById('fMemTelp').value.trim() || '0812-0000-0000',
        peran: document.getElementById('fMemPeran').value,
        status: document.getElementById('fMemStatus').value
      };
      if (member) {
        Object.assign(member, payload);
        addActivity('member', 'Memperbarui Data Anggota', `Profil ${nama} (${nim}) diperbarui.`);
        showToast('Data Anggota Diperbarui', `Perubahan untuk ${nama} berhasil disimpan.`);
      } else {
        STORE.members.unshift({ id: Date.now(), ...payload, bergabung: new Date().toISOString().slice(0, 10) });
        addActivity('member', 'Mendaftarkan Anggota Baru', `${nama} (${nim}) bergabung ke Perpustakaan UNPAM.`);
        showToast('Anggota Baru Terdaftar', `${nama} sekarang dapat meminjam koleksi buku.`);
      }
      saveStore();
      closeModal();
      navigateTo(STORE.currentPage);
    });
  }

  function openCategoryModal(cat = null) {
    openModal({
      title: cat ? 'Edit Kategori Buku' : 'Tambah Kategori Buku Baru',
      size: 'sm',
      bodyHtml: `
        <form class="form-grid">
          <div class="form-field">
            <label for="fCatKode">Kode Kategori</label>
            <input id="fCatKode" value="${esc(cat?.kode || '')}" placeholder="Contoh: SI" maxlength="8" required>
          </div>
          <div class="form-field">
            <label for="fCatWarna">Warna Identitas</label>
            <input id="fCatWarna" type="color" value="${esc(cat?.warna || '#16A34A')}" style="height:40px;padding:4px;">
          </div>
          <div class="form-field full">
            <label for="fCatNama">Nama Kategori</label>
            <input id="fCatNama" value="${esc(cat?.nama || '')}" placeholder="Contoh: Sistem Informasi" required>
          </div>
          <div class="form-field full">
            <label for="fCatDesk">Deskripsi Singkat</label>
            <textarea id="fCatDesk" rows="3">${esc(cat?.deskripsi || '')}</textarea>
          </div>
        </form>
      `,
      footerHtml: `
        <button class="btn btn-outline" type="button" id="cancelCatBtn">Batal</button>
        <button class="btn btn-emerald" type="button" id="saveCatBtn">${icon('check')} Simpan Kategori</button>
      `
    });
    document.getElementById('cancelCatBtn').addEventListener('click', closeModal);
    document.getElementById('saveCatBtn').addEventListener('click', () => {
      const nama = document.getElementById('fCatNama').value.trim();
      const kode = document.getElementById('fCatKode').value.trim().toUpperCase() || 'KAT';
      if (!nama) {
        showToast('Nama Kategori Wajib Diisi', '', 'error');
        return;
      }
      if (cat) {
        cat.nama = nama;
        cat.kode = kode;
        cat.warna = document.getElementById('fCatWarna').value;
        cat.deskripsi = document.getElementById('fCatDesk').value.trim();
        showToast('Kategori Diperbarui', `Kategori ${nama} berhasil disimpan.`);
      } else {
        STORE.categories.push({
          id: Date.now(), kode, nama,
          warna: document.getElementById('fCatWarna').value,
          deskripsi: document.getElementById('fCatDesk').value.trim() || 'Kategori koleksi Perpustakaan UNPAM.',
          koleksi: 0
        });
        showToast('Kategori Ditambahkan', `Kategori ${nama} telah ditambahkan.`);
      }
      saveStore();
      closeModal();
      navigateTo(STORE.currentPage);
    });
  }

  function openBookDetailModal(book) {
    openModal({
      title: 'Detail Informasi Buku',
      bodyHtml: `
        <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">
          <div style="width:92px;height:126px;border-radius:12px;background:linear-gradient(145deg,${esc(book.coverColor)},#16A34A);color:#fff;display:grid;place-items:center;font-weight:800;font-size:1.3rem;flex-shrink:0;overflow:hidden;box-shadow:var(--shadow-md);">
            ${book.coverImage ? `<img src="${esc(book.coverImage)}" style="width:100%;height:100%;object-fit:cover;">` : esc(book.kode.split('-')[1] || 'BK')}
          </div>
          <div style="flex:1;min-width:220px;">
            <span class="code-chip">${esc(book.kode)}</span>
            <h4 style="margin:8px 0 4px;font-size:1.12rem;color:var(--primary);">${esc(book.judul)}</h4>
            <p style="margin:0 0 12px;font-size:0.84rem;color:var(--text-secondary);">Oleh <strong>${esc(book.penulis)}</strong> · ${esc(book.penerbit)} (${esc(book.tahun)})</p>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;font-size:0.81rem;">
              <div><span style="color:var(--text-secondary);">ISBN:</span><br><strong>${esc(book.isbn)}</strong></div>
              <div><span style="color:var(--text-secondary);">Kategori:</span><br><strong>${esc(book.kategori)}</strong></div>
              <div><span style="color:var(--text-secondary);">Lokasi Rak:</span><br><strong>${esc(book.rak)}</strong></div>
              <div><span style="color:var(--text-secondary);">Ketersediaan:</span><br><strong>${book.stokTersedia} dari ${book.stokTotal} eksemplar</strong></div>
            </div>
          </div>
        </div>
      `,
      footerHtml: `<button class="btn btn-primary" type="button" onclick="document.getElementById('modalOverlay').classList.remove('open')">Tutup</button>`
    });
  }

  function openMemberDetailModal(member) {
    const history = STORE.loans.filter((l) => l.memberId === member.id || l.nim === member.nim);
    openModal({
      title: 'Profil & Riwayat Peminjaman Anggota',
      size: 'lg',
      bodyHtml: `
        <div class="info-summary-box" style="margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <strong style="font-size:1.05rem;color:var(--primary);">${esc(member.nama)}</strong>
              <div style="font-size:0.8rem;color:var(--text-secondary);">${esc(member.nim)} · ${esc(member.prodi)} (${esc(member.fakultas)})</div>
            </div>
            ${statusBadge(member.status)}
          </div>
          <div style="font-size:0.79rem;color:var(--text-secondary);margin-top:4px;">Email: ${esc(member.email)} · Telp: ${esc(member.telepon)}</div>
        </div>
        <h4 style="margin:0 0 10px;font-size:0.9rem;">Riwayat Peminjaman</h4>
        ${history.length ? `
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>ID</th><th>Judul Buku</th><th>Pinjam</th><th>Jatuh Tempo</th><th>Status</th></tr></thead>
              <tbody>
                ${history.map((h) => `<tr><td><span class="code-chip">${esc(h.id)}</span></td><td>${esc(h.judul)}</td><td>${esc(h.tglPinjam)}</td><td>${esc(h.jatuhTempo)}</td><td>${statusBadge(h.status)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : `<p style="font-size:0.83rem;color:var(--text-secondary);">Belum ada riwayat transaksi untuk anggota ini.</p>`}
      `,
      footerHtml: `<button class="btn btn-primary" type="button" onclick="document.getElementById('modalOverlay').classList.remove('open')">Tutup</button>`
    });
  }

  // ------------------------------------------------------------------------
  // 13. NAVIGATION, SKELETON DEMO & GLOBAL EVENTS
  // ------------------------------------------------------------------------
  function enhanceResponsiveTables(root = document) {
    root.querySelectorAll('.table-scroll').forEach((wrap) => {
      if (wrap.previousElementSibling?.classList.contains('table-scroll-hint')) return;
      const hint = document.createElement('div');
      hint.className = 'table-scroll-hint';
      hint.innerHTML = '<span>&larr; Geser tabel ke samping untuk kolom lainnya</span><span>&rarr;</span>';
      wrap.parentNode.insertBefore(hint, wrap);
    });
  }

  function navigateTo(pageKey) {
    const cfg = getRoleCfg();
    if (cfg.allowedPages && !cfg.allowedPages.includes(pageKey)) {
      pageKey = cfg.landing;
    }

    STORE.currentPage = pageKey;
    const meta = PAGE_META[pageKey] || PAGE_META[cfg.landing] || PAGE_META.dashboard;
    document.getElementById('topbarTitle').textContent = meta.title;
    document.getElementById('breadcrumbNav').innerHTML = `
      <span>Perpustakaan UNPAM</span><span>/</span><span>${esc(meta.group)}</span><span>/</span><strong>${esc(meta.label)}</strong>
    `;

    // Update active sidebar link
    document.querySelectorAll('.nav-link, .nav-sublink').forEach((el) => {
      el.classList.toggle('active', el.dataset.nav === pageKey);
    });

    // Close mobile drawer on navigate
    document.getElementById('appShell').classList.remove('mobile-drawer-open');
    document.body.classList.remove('drawer-open');

    if (pageKey === 'dashboard') renderDashboard();
    else if (pageKey === 'petugas-home') renderPetugasHome();
    else if (pageKey === 'member-home') renderMemberHome();
    else if (pageKey === 'riwayat-saya') renderMemberLoans();
    else if (pageKey === 'reservasi-saya') renderMemberReservations();
    else if (pageKey === 'denda-saya') renderMemberFinesAndCard();
    else if (pageKey === 'katalog' || pageKey === 'manajemen-koleksi') renderBooksPage();
    else if (pageKey === 'anggota') renderMembersPage();
    else if (pageKey === 'peminjaman') renderLoanPage();
    else if (pageKey === 'pengembalian') renderReturnPage();
    else if (pageKey === 'kategori') renderCategoriesPage();
    else if (pageKey.startsWith('laporan-')) {
      const mapTab = { 'laporan-peminjaman': 'peminjaman', 'laporan-pengembalian': 'pengembalian', 'laporan-koleksi': 'stok', 'laporan-anggota': 'anggota' };
      STORE.reportTab = mapTab[pageKey] || 'peminjaman';
      renderReportsPage();
    } else renderSecondaryPage(pageKey);

    enhanceResponsiveTables(document.getElementById('pageContent'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderNotifications() {
    const unread = STORE.notifications.filter((n) => n.unread).length;
    const badge = document.getElementById('notifCountBadge');
    badge.textContent = unread;
    badge.style.display = unread > 0 ? 'grid' : 'none';

    const list = document.getElementById('notifList');
    const colorMap = {
      danger: { bg: '#FEF2F2', color: '#DC2626', ic: 'clock-alert' },
      gold: { bg: '#FEF9E7', color: '#B59024', ic: 'bookmark' },
      warning: { bg: '#FFFBEB', color: '#D97706', ic: 'alert-triangle' },
      success: { bg: '#ECFDF5', color: '#16A34A', ic: 'check' }
    };
    list.innerHTML = STORE.notifications.map((n) => {
      const st = colorMap[n.kind] || colorMap.success;
      return `
        <div class="notif-item ${n.unread ? 'unread' : ''}" data-notif-id="${n.id}">
          <div class="notif-dot" style="background:${st.bg};color:${st.color};">${icon(st.ic)}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:0.8rem;font-weight:700;color:var(--text-primary);">${esc(n.title)}</div>
            <div style="font-size:0.74rem;color:var(--text-secondary);margin-top:2px;">${esc(n.desc)}</div>
            <div style="font-size:0.68rem;color:var(--text-muted);margin-top:3px;">${esc(n.time)}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function showLoadingSkeletonThenRefresh() {
    const page = document.getElementById('pageContent');
    page.innerHTML = `
      <div class="skeleton" style="height:132px;border-radius:16px;"></div>
      <div class="kpi-grid">
        <div class="skeleton" style="height:130px;border-radius:16px;"></div>
        <div class="skeleton" style="height:130px;border-radius:16px;"></div>
        <div class="skeleton" style="height:130px;border-radius:16px;"></div>
        <div class="skeleton" style="height:130px;border-radius:16px;"></div>
      </div>
      <div class="skeleton" style="height:320px;border-radius:16px;"></div>
    `;
    setTimeout(() => {
      navigateTo(STORE.currentPage);
      showToast('Data Disegarkan', 'Seluruh statistik dan tabel telah diperbarui.');
    }, 450);
  }

  // ------------------------------------------------------------------------
  // 14. INITIALIZATION & GLOBAL DELEGATION
  // ------------------------------------------------------------------------
  function applyRoleProfile() {
    const cfg = getRoleCfg();
    sessionStorage.setItem('unpam_role', STORE.currentRole);
    document.querySelector('.sidebar-profile-name').textContent = cfg.short;
    document.querySelector('.sidebar-profile-role').textContent = cfg.unit;
    document.querySelector('.profile-trigger-name').textContent = cfg.name;
    document.querySelector('.profile-trigger-role').textContent = cfg.roleLabel;
    document.getElementById('dropdownUserName').textContent = cfg.name;
    document.getElementById('dropdownUserEmail').textContent = cfg.email;

    const pill = document.getElementById('roleIndicatorPill');
    if (pill) {
      pill.textContent = cfg.badgeText;
      pill.className = `role-mode-pill ${cfg.badgeClass}`;
    }

    document.getElementById('globalSearchInput').placeholder = cfg.searchPlaceholder;
    document.getElementById('dropdownSettingsBtn').style.display = STORE.currentRole === 'admin' ? 'flex' : 'none';
    document.getElementById('dropdownHistoryBtn').setAttribute('data-nav', STORE.currentRole === 'mahasiswa' ? 'riwayat-saya' : 'riwayat');

    document.querySelectorAll('.avatar-circle').forEach((av) => {
      const dot = av.querySelector('.online-dot');
      av.textContent = cfg.initials;
      if (dot) av.appendChild(dot);
    });

    renderSidebarForRole();
  }

  function detectRoleFromEmail(email, fallbackRole) {
    const lower = email.toLowerCase();
    if (lower.includes('staf') || lower.includes('petugas') || lower.includes('pustakawan')) return 'petugas';
    if (lower.includes('mahasiswa') || lower.includes('student') || lower.includes('mhs') || lower.includes('dosen')) return 'mahasiswa';
    if (lower.includes('admin')) return 'admin';
    return fallbackRole;
  }

  function setAuthView(isAuthenticated, noticeText = '', noticeKind = '') {
    const loginView = document.getElementById('loginView');
    const appShell = document.getElementById('appShell');
    const noticeEl = document.getElementById('loginNotice');

    if (isAuthenticated) {
      sessionStorage.setItem('unpam_auth', '1');
      loginView.hidden = true;
      appShell.hidden = false;
      applyRoleProfile();
      const cfg = getRoleCfg();
      document.title = `${cfg.roleLabel} — Sistem Informasi Perpustakaan Universitas Pamulang (UNPAM)`;
      renderNotifications();
      navigateTo(STORE.currentPage && (!cfg.allowedPages || cfg.allowedPages.includes(STORE.currentPage)) ? STORE.currentPage : cfg.landing);
    } else {
      sessionStorage.setItem('unpam_auth', '0');
      appShell.hidden = true;
      loginView.hidden = false;
      document.title = 'Masuk — Sistem Informasi Perpustakaan Universitas Pamulang (UNPAM)';
      if (noticeText) {
        noticeEl.textContent = noticeText;
        noticeEl.className = `login-notice ${noticeKind}`.trim();
        noticeEl.hidden = false;
      } else {
        noticeEl.hidden = true;
      }
      document.getElementById('loginEmail').focus();
    }
  }

  function init() {
    loadStore();
    hydrateIcons(document);
    STORE.currentRole = sessionStorage.getItem('unpam_role') || 'admin';
    STORE.currentPage = getRoleCfg().landing;

    // Live cross-tab synchronization (e.g. Mahasiswa Tab <-> Petugas/Admin Tab)
    window.addEventListener('storage', (e) => {
      if (e.key === STORE_KEY) {
        loadStore();
        renderNotifications();
        const pendingRsv = STORE.reservations.filter((r) => r.status === 'Menunggu').length;
        document.querySelectorAll('#sidebarNav .nav-badge').forEach((b) => { b.textContent = pendingRsv; });
        if (sessionStorage.getItem('unpam_auth') !== '0') {
          navigateTo(STORE.currentPage);
        }
      }
    });

    const isLoggedIn = sessionStorage.getItem('unpam_auth') !== '0';
    setAuthView(isLoggedIn);

    const shell = document.getElementById('appShell');
    const closeDrawer = () => {
      shell.classList.remove('mobile-drawer-open');
      document.body.classList.remove('drawer-open');
    };
    document.getElementById('sidebarCollapseBtn').addEventListener('click', () => {
      if (window.innerWidth <= 991 && window.innerWidth >= 768) {
        shell.classList.toggle('tablet-expanded');
      } else {
        shell.classList.toggle('sidebar-collapsed');
      }
    });
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      shell.classList.add('mobile-drawer-open');
      document.body.classList.add('drawer-open');
    });
    document.getElementById('mobileSidebarCloseBtn')?.addEventListener('click', closeDrawer);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeDrawer);

    // Login Form Events
    const loginForm = document.getElementById('loginForm');
    const loginEmail = document.getElementById('loginEmail');
    const loginPwd = document.getElementById('loginPassword');
    const toggleBtn = document.getElementById('togglePasswordBtn');
    const submitBtn = document.getElementById('loginSubmitBtn');
    let selectedRole = STORE.currentRole;

    toggleBtn.addEventListener('click', () => {
      const hidden = loginPwd.type === 'password';
      loginPwd.type = hidden ? 'text' : 'password';
      toggleBtn.querySelector('.icon-slot').innerHTML = icon(hidden ? 'eye-off' : 'eye');
    });

    document.querySelectorAll('[data-demo-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedRole = btn.dataset.demoRole;
        document.querySelectorAll('[data-demo-role]').forEach((b) => b.classList.toggle('active', b === btn));
        loginEmail.value = btn.dataset.email;
        loginPwd.value = selectedRole === 'admin' ? 'UnpamPerpus!2026' : 'DemoPerpus!2026';
        document.getElementById('loginNotice').hidden = true;
      });
    });

    document.getElementById('forgotPasswordBtn').addEventListener('click', () => {
      openModal({
        title: 'Lupa Password?',
        size: 'sm',
        bodyHtml: `
          <p style="margin-top:0;font-size:0.85rem;color:var(--text-secondary);line-height:1.6;">
            Untuk reset kata sandi akun Administrator atau Petugas Perpustakaan UNPAM, silakan hubungi tim IT Perpustakaan melalui email <strong>it-perpus@unpam.ac.id</strong> dengan menyertakan NIP/NIDN Anda.
          </p>
          <p style="margin-bottom:0;font-size:0.82rem;color:var(--primary);font-weight:600;">Untuk mode pratinjau, pilih tombol peran (Administrator / Petugas / Mahasiswa) di bawah form login.</p>
        `,
        footerHtml: `<button class="btn btn-primary" type="button" onclick="document.getElementById('modalOverlay').classList.remove('open')">Mengerti</button>`
      });
    });

    document.getElementById('contactAdminBtn').addEventListener('click', () => {
      openModal({
        title: 'Hubungi Administrator Perpustakaan',
        size: 'sm',
        bodyHtml: `
          <div class="info-summary-box">
            <strong>Layanan Bantuan IT &amp; Sirkulasi UNPAM</strong>
            <span style="font-size:0.81rem;color:var(--text-secondary);">Email: admin.perpus@unpam.ac.id</span>
            <span style="font-size:0.81rem;color:var(--text-secondary);">Meja Layanan: Gedung A Lt. 2 · Kampus Viktor</span>
            <span style="font-size:0.81rem;color:var(--text-secondary);">Jam Layanan: Senin - Sabtu (08.00 - 20.00 WIB)</span>
          </div>
        `,
        footerHtml: `<button class="btn btn-primary" type="button" onclick="document.getElementById('modalOverlay').classList.remove('open')">Tutup</button>`
      });
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginEmail.value.trim();
      const pwd = loginPwd.value;
      const validUser = email.length >= 3;
      const validPwd = pwd.length >= 4;
      loginEmail.closest('.form-field').classList.toggle('invalid', !validUser);
      loginPwd.closest('.form-field').classList.toggle('invalid', !validPwd);

      if (!validUser || !validPwd) {
        const noticeEl = document.getElementById('loginNotice');
        noticeEl.textContent = 'Email/username atau password tidak valid. Periksa kembali isian Anda.';
        noticeEl.className = 'login-notice error';
        noticeEl.hidden = false;
        return;
      }

      // Loading animation before entering dashboard
      const originalHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="login-spinner" aria-hidden="true"></span><span>Memverifikasi Akun...</span>`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;

        STORE.currentRole = detectRoleFromEmail(email, selectedRole);
        const cfg = getRoleCfg();
        STORE.currentPage = cfg.landing;
        setAuthView(true);
        showToast('Login Berhasil', `Selamat datang, ${cfg.name} (${cfg.roleLabel}).`);
      }, 420);
    });

    // Submenu accordion toggles
    document.querySelectorAll('[data-toggle-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const li = btn.closest('.nav-item');
        li.classList.toggle('open');
      });
    });

    // Dropdowns (Notif & Profile)
    const notifDrop = document.getElementById('notifDropdown');
    const profileDrop = document.getElementById('profileDropdown');
    document.getElementById('notifToggleBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      profileDrop.classList.remove('open');
      notifDrop.classList.toggle('open');
    });
    document.getElementById('profileToggleBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      notifDrop.classList.remove('open');
      profileDrop.classList.toggle('open');
    });
    document.getElementById('markAllReadBtn').addEventListener('click', () => {
      STORE.notifications.forEach((n) => { n.unread = false; });
      saveStore();
      renderNotifications();
      showToast('Notifikasi Dibaca', 'Semua pemberitahuan telah ditandai terbaca.');
    });

    // Global Search Bar & Mobile Search Toggle
    const searchBox = document.getElementById('topbarSearchBox');
    const mobileSearchBtn = document.getElementById('mobileSearchBtn');
    const searchInput = document.getElementById('globalSearchInput');
    const searchDrop = document.getElementById('globalSearchResults');
    mobileSearchBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const opened = searchBox.classList.toggle('mobile-open');
      mobileSearchBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
      if (opened) searchInput.focus();
      else searchDrop.classList.remove('open');
    });
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchDrop.classList.remove('open');
        return;
      }
      const bMatches = STORE.books.filter((b) => b.judul.toLowerCase().includes(q) || b.kode.toLowerCase().includes(q) || b.penulis.toLowerCase().includes(q)).slice(0, 3);
      const isStaff = STORE.currentRole !== 'mahasiswa';
      const mMatches = isStaff ? STORE.members.filter((m) => m.nama.toLowerCase().includes(q) || m.nim.includes(q)).slice(0, 3) : [];
      const lMatches = isStaff ? STORE.loans.filter((l) => l.id.toLowerCase().includes(q) || l.nama.toLowerCase().includes(q)).slice(0, 2) : [];

      let html = '';
      if (bMatches.length) {
        html += `<div class="search-result-group">Koleksi Buku</div>` + bMatches.map((b) => `
          <button class="search-result-item" data-view-book="${b.id}" type="button">
            <div><div class="search-result-main">${esc(b.judul)}</div><div class="search-result-sub">${esc(b.kode)} · ${esc(b.penulis)}</div></div>
            <span class="code-chip">${b.stokTersedia} eks</span>
          </button>
        `).join('');
      }
      if (mMatches.length) {
        html += `<div class="search-result-group">Anggota</div>` + mMatches.map((m) => `
          <button class="search-result-item" data-view-member="${m.id}" type="button">
            <div><div class="search-result-main">${esc(m.nama)}</div><div class="search-result-sub">${esc(m.nim)} · ${esc(m.prodi)}</div></div>
            ${statusBadge(m.status)}
          </button>
        `).join('');
      }
      if (lMatches.length) {
        html += `<div class="search-result-group">Transaksi</div>` + lMatches.map((l) => `
          <button class="search-result-item" data-view-loan="${esc(l.id)}" type="button">
            <div><div class="search-result-main">${esc(l.id)} — ${esc(l.nama)}</div><div class="search-result-sub">${esc(l.judul)}</div></div>
            ${statusBadge(l.status)}
          </button>
        `).join('');
      }
      if (!html) {
        html = `<div style="padding:14px;text-align:center;font-size:0.8rem;color:var(--text-secondary);">Tidak ada hasil untuk "${esc(searchInput.value)}"</div>`;
      }
      searchDrop.innerHTML = html;
      searchDrop.classList.add('open');
    });

    // Keyboard shortcut Ctrl+K / Cmd+K
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
        searchBox?.classList.remove('mobile-open');
        searchDrop.classList.remove('open');
        notifDrop.classList.remove('open');
        profileDrop.classList.remove('open');
      }
    });

    // Help & Refresh & Logout
    document.getElementById('refreshSkeletonBtn').addEventListener('click', showLoadingSkeletonThenRefresh);
    document.getElementById('helpBtn').addEventListener('click', () => {
      openModal({
        title: 'Pusat Bantuan Administrator',
        size: 'sm',
        bodyHtml: `
          <div style="font-size:0.84rem;color:var(--text-secondary);line-height:1.6;">
            <p style="margin-top:0;"><strong style="color:var(--primary);">Pintasan Cepat:</strong></p>
            <ul style="padding-left:18px;margin:0 0 12px;">
              <li>Tekan <strong>Ctrl + K</strong> untuk pencarian cepat buku, NIM, atau ID transaksi.</li>
              <li>Gunakan tombol <strong>Ciutkan Sidebar</strong> untuk ruang kerja tabel yang lebih luas.</li>
              <li>Seluruh modul siap dihubungkan ke skema MySQL <code>perpustakaan</code> (PHP PDO).</li>
            </ul>
            <p style="margin:0;">Kontak Teknis IT UNPAM: <strong>it-perpus@unpam.ac.id</strong></p>
          </div>
        `,
        footerHtml: `<button class="btn btn-primary" type="button" onclick="document.getElementById('modalOverlay').classList.remove('open')">Mengerti</button>`
      });
    });

    const handleLogout = () => {
      notifDrop.classList.remove('open');
      profileDrop.classList.remove('open');
      const cfg = getRoleCfg();
      confirmDialog({
        title: 'Keluar dari Sistem',
        message: `Apakah Anda yakin ingin mengakhiri sesi ${cfg.roleLabel} Perpustakaan UNPAM?`,
        confirmLabel: 'Ya, Logout',
        onConfirm: () => {
          setAuthView(false, 'Anda telah berhasil keluar dari sistem. Silakan pilih peran dan masuk kembali.');
          showToast('Logout Berhasil', `Sesi ${cfg.roleLabel} telah diakhiri.`, 'warning');
        }
      });
    };
    document.getElementById('sidebarLogoutBtn').addEventListener('click', handleLogout);
    document.getElementById('topbarLogoutBtn').addEventListener('click', handleLogout);

    // Modal close handlers
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'modalOverlay') closeModal();
    });

    // Global Click Delegation
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown-wrap')) {
        notifDrop.classList.remove('open');
        profileDrop.classList.remove('open');
      }
      if (!e.target.closest('.topbar-search') && !e.target.closest('#mobileSearchBtn')) {
        searchDrop.classList.remove('open');
        searchBox?.classList.remove('mobile-open');
      }

      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        e.preventDefault();
        navigateTo(navBtn.dataset.nav);
        return;
      }

      const actEl = e.target.closest('[data-action]');
      if (actEl) {
        const act = actEl.dataset.action;
        if (act === 'modal-add-book') openBookFormModal(null);
        else if (act === 'modal-add-member') openMemberFormModal(null);
        else if (act === 'modal-add-category') openCategoryModal(null);
        else if (act === 'open-profile-modal') {
          const cfg = getRoleCfg();
          openModal({
            title: `Profil ${cfg.roleLabel}`,
            size: 'sm',
            bodyHtml: `
              <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;">
                <div class="avatar-circle" style="width:52px;height:52px;font-size:1.1rem;">${esc(cfg.initials)}</div>
                <div>
                  <strong style="font-size:1rem;color:var(--primary);">${esc(cfg.name)}</strong>
                  <div style="font-size:0.8rem;color:var(--text-secondary);">${esc(cfg.roleLabel)} · Perpustakaan UNPAM</div>
                </div>
              </div>
              <div class="info-summary-box">
                <span style="font-size:0.8rem;">Identitas / Unit: <strong>${esc(cfg.unit)}</strong></span>
                <span style="font-size:0.8rem;">Email: <strong>${esc(cfg.email)}</strong></span>
                <span style="font-size:0.8rem;">Hak Akses: <strong>${esc(cfg.badgeText)}</strong></span>
              </div>
            `,
            footerHtml: `<button class="btn btn-primary" type="button" onclick="document.getElementById('modalOverlay').classList.remove('open')">Tutup</button>`
          });
        }
        return;
      }

      const viewBook = e.target.closest('[data-view-book]');
      if (viewBook) {
        const b = STORE.books.find((x) => x.id === Number(viewBook.dataset.viewBook));
        if (b) openBookDetailModal(b);
        searchDrop.classList.remove('open');
        return;
      }
      const editBook = e.target.closest('[data-edit-book]');
      if (editBook) {
        const b = STORE.books.find((x) => x.id === Number(editBook.dataset.editBook));
        if (b) openBookFormModal(b);
        return;
      }
      const delBook = e.target.closest('[data-del-book]');
      if (delBook) {
        const b = STORE.books.find((x) => x.id === Number(delBook.dataset.delBook));
        if (!b) return;
        confirmDialog({
          title: 'Hapus Koleksi Buku',
          message: `Buku "${b.judul}" (${b.kode}) akan dihapus dari katalog. Tindakan ini tidak dapat dibatalkan.`,
          onConfirm: () => {
            STORE.books = STORE.books.filter((x) => x.id !== b.id);
            addActivity('stock', 'Menghapus Koleksi Buku', `Buku "${b.judul}" (${b.kode}) dihapus dari katalog.`);
            saveStore();
            showToast('Buku Dihapus', `"${b.judul}" telah dihapus dari katalog.`);
            navigateTo(STORE.currentPage);
          }
        });
        return;
      }

      const viewMem = e.target.closest('[data-view-member]');
      if (viewMem) {
        const m = STORE.members.find((x) => x.id === Number(viewMem.dataset.viewMember));
        if (m) openMemberDetailModal(m);
        searchDrop.classList.remove('open');
        return;
      }
      const editMem = e.target.closest('[data-edit-member]');
      if (editMem) {
        const m = STORE.members.find((x) => x.id === Number(editMem.dataset.editMember));
        if (m) openMemberFormModal(m);
        return;
      }
      const delMem = e.target.closest('[data-del-member]');
      if (delMem) {
        const m = STORE.members.find((x) => x.id === Number(delMem.dataset.delMember));
        if (!m) return;
        confirmDialog({
          title: 'Hapus Data Anggota',
          message: `Data anggota "${m.nama}" (${m.nim}) akan dihapus permanen.`,
          onConfirm: () => {
            STORE.members = STORE.members.filter((x) => x.id !== m.id);
            addActivity('member', 'Menghapus Data Anggota', `Anggota "${m.nama}" (${m.nim}) dihapus.`);
            saveStore();
            showToast('Anggota Dihapus', `Data ${m.nama} telah dihapus.`);
            navigateTo(STORE.currentPage);
          }
        });
        return;
      }

      const editCat = e.target.closest('[data-edit-cat]');
      if (editCat) {
        const c = STORE.categories.find((x) => x.id === Number(editCat.dataset.editCat));
        if (c) openCategoryModal(c);
        return;
      }
      const delCat = e.target.closest('[data-del-cat]');
      if (delCat) {
        const c = STORE.categories.find((x) => x.id === Number(delCat.dataset.delCat));
        if (!c) return;
        confirmDialog({
          title: 'Hapus Kategori Buku',
          message: `Kategori "${c.nama}" akan dihapus dari daftar kategori.`,
          onConfirm: () => {
            STORE.categories = STORE.categories.filter((x) => x.id !== c.id);
            saveStore();
            showToast('Kategori Dihapus', `Kategori ${c.nama} berhasil dihapus.`);
            navigateTo(STORE.currentPage);
          }
        });
        return;
      }

      const viewLoan = e.target.closest('[data-view-loan]');
      if (viewLoan) {
        const l = STORE.loans.find((x) => x.id === viewLoan.dataset.viewLoan);
        if (!l) return;
        searchDrop.classList.remove('open');
        openModal({
          title: `Detail Transaksi ${l.id}`,
          size: 'sm',
          bodyHtml: `
            <div class="info-summary-box">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="code-chip">${esc(l.id)}</span>
                ${statusBadge(l.status)}
              </div>
              <strong style="margin-top:6px;">${esc(l.judul)}</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary);">Peminjam: ${esc(l.nama)} (${esc(l.nim)})</span>
              <span style="font-size:0.8rem;color:var(--text-secondary);">Tanggal Pinjam: ${esc(l.tglPinjam)}</span>
              <span style="font-size:0.8rem;color:var(--text-secondary);">Batas Pengembalian: ${esc(l.jatuhTempo)}</span>
              <span style="font-size:0.8rem;color:var(--text-secondary);">Tanggal Kembali: ${esc(l.tglKembali || 'Belum dikembalikan')}</span>
            </div>
          `,
          footerHtml: `<button class="btn btn-primary" type="button" onclick="document.getElementById('modalOverlay').classList.remove('open')">Tutup</button>`
        });
        return;
      }

      const quickRet = e.target.closest('[data-quick-return]');
      if (quickRet) {
        const res = processReturnLoan(quickRet.dataset.quickReturn);
        if (!res) return;
        showToast('Pengembalian Tercatat', `Transaksi ${res.loan.id} selesai${res.fine > 0 ? ` (Denda ${formatRupiah(res.fine)})` : ''} dan stok bertambah.`);
        navigateTo(STORE.currentPage);
        return;
      }

      const rejectRsv = e.target.closest('[data-reject-rsv]');
      if (rejectRsv) {
        const r = STORE.reservations.find((x) => x.id === rejectRsv.dataset.rejectRsv);
        if (r) {
          r.status = 'Ditolak';
          addActivity('loan', 'Menolak Reservasi', `${r.id} (${r.judul}) ditolak oleh petugas.`);
          saveStore();
          showToast('Reservasi Ditolak', `Permintaan ${r.id} telah ditolak.`, 'warning');
          navigateTo(STORE.currentPage);
        }
        return;
      }

      const convertRsv = e.target.closest('[data-convert-rsv]');
      if (convertRsv) {
        if (convertReservationToLoan(convertRsv.dataset.convertRsv)) {
          navigateTo(STORE.currentPage);
        }
        return;
      }

      const reserveBtn = e.target.closest('[data-reserve-book]');
      if (reserveBtn) {
        const b = STORE.books.find((x) => x.id === Number(reserveBtn.dataset.reserveBook));
        if (!b) return;
        const me = STORE.members.find((m) => m.nim === STORE.currentMemberNim) || STORE.members[0];
        const exists = STORE.reservations.some((r) => r.nim === me.nim && r.kode === b.kode && (r.status === 'Menunggu' || r.status === 'Siap Diambil'));
        if (exists) {
          showToast('Sudah Direservasi', `Buku "${b.judul}" sudah ada di daftar reservasi aktif Anda.`, 'warning');
          return;
        }
        const rsvId = `RSV-2026-0${82 + STORE.reservations.length}`;
        STORE.reservations.unshift({
          id: rsvId,
          nama: me.nama,
          nim: me.nim,
          judul: b.judul,
          kode: b.kode,
          tanggal: new Date().toISOString().slice(0, 10),
          status: 'Menunggu'
        });
        addActivity('loan', 'Permintaan Reservasi Baru', `${me.nama} (${me.nim}) mengajukan reservasi "${b.judul}" (${rsvId}).`);
        pushNotification('Permintaan Reservasi Baru', `${me.nama} memesan "${b.judul}" (${b.kode}).`, 'gold');
        saveStore();
        showToast('Reservasi Berhasil', `"${b.judul}" ditambahkan ke antrean persetujuan petugas.`);
        navigateTo(STORE.currentPage);
        return;
      }

      const memExtendBtn = e.target.closest('[data-member-extend]');
      if (memExtendBtn) {
        const l = STORE.loans.find((x) => x.id === memExtendBtn.dataset.memberExtend);
        if (!l) return;
        const next = new Date(new Date(l.jatuhTempo).getTime() + 7 * 86400000).toISOString().slice(0, 10);
        l.jatuhTempo = next;
        addActivity('loan', 'Perpanjangan Mandiri Anggota', `${l.nama} memperpanjang ${l.id} hingga ${next}.`);
        pushNotification('Perpanjangan Masa Pinjam', `${l.nama} memperpanjang "${l.judul}" sampai ${next}.`, 'success');
        saveStore();
        showToast('Perpanjangan Disetujui', `Batas pengembalian ${l.id} diperpanjang hingga ${next}.`);
        navigateTo(STORE.currentPage);
        return;
      }

      const pageBtn = e.target.closest('[data-page-go]');
      if (pageBtn && !pageBtn.disabled) {
        const k = pageBtn.dataset.pageKey;
        STORE.pagination[k] = Number(pageBtn.dataset.pageGo);
        if (k === 'katalog') renderBooksPage();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
