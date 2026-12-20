export interface TimelineItem {
  fase: string;
  tanggal: string;
  judul: string;
  deskripsi: string;
  /** ISO 8601 WIB (+07:00) waktu mulai fase */
  mulai: string;
  /** ISO 8601 WIB (+07:00) waktu berakhir fase */
  selesai: string;
}

export interface FaqItem {
  pertanyaan: string;
  jawaban: string;
}

export interface DokumenItem {
  id: string;
  judul: string;
  kategori: string;
  deskripsi: string;
  info_file: string;
  download_url: string;
  view_url: string;
  download_filename: string;
  utama?: boolean;
}

export const DOKUMEN_PASCAL: DokumenItem[] = [
  {
    id: "buku-juknis",
    judul: "Buku Juknis PASCAL XV",
    kategori: "Dokumen Utama",
    deskripsi:
      "Buku petunjuk teknis resmi berisi syarat peserta, mekanisme perlombaan, kriteria penilaian, dan narahubung (CP) seluruh 29 cabang lomba.",
    info_file: "PDF · 81 Halaman · 979 KB",
    download_url: "/api/dokumen/buku-juknis",
    view_url: "/docs/buku-juknis-pascal-xv.pdf",
    download_filename: "Buku-Juknis-PASCAL-XV.pdf",
    utama: true,
  },
  {
    id: "susunan-acara",
    judul: "Susunan Acara PASCAL XV",
    kategori: "Rundown Kegiatan",
    deskripsi:
      "Jadwal kegiatan harian lengkap mulai Pembukaan Day 1 (Kamis, 21 Januari 2027) hingga Penutupan Day 5 (Senin, 25 Januari 2027).",
    info_file: "PDF · 3 Halaman · 294 KB",
    download_url: "/api/dokumen/susunan-acara",
    view_url: "/docs/susunan-acara-pascal-xv.pdf",
    download_filename: "Susunan-Acara-PASCAL-XV.pdf",
  },
  {
    id: "lembar-orisinalitas",
    judul: "Lembar Pernyataan Orisinalitas Karya",
    kategori: "Berkas Wajib Karya",
    deskripsi:
      "Format surat pernyataan keaslian karya bermaterai Rp10.000 untuk peserta cabang Film Pendek, Desain Poster, Esai, dan Fotografi.",
    info_file: "PDF · 1 Halaman · 213 KB",
    download_url: "/api/dokumen/lembar-orisinalitas",
    view_url: "/docs/lembar-pernyataan-orisinalitas-karya-pascal-xv.pdf",
    download_filename: "Lembar-Pernyataan-Orisinalitas-Karya-PASCAL-XV.pdf",
  },
];

/**
 * Konfigurasi 4 URL Spreadsheet Rekap Pendaftaran per Kategori Tingkat.
 * Panitia dapat mengganti masing-masing URL di bawah ini jika diperlukan.
 */
export interface SpreadsheetJenjangConfig {
  spreadsheet_smp_mts: string;
  spreadsheet_sma_ma: string;
  spreadsheet_smp_sma: string;
  spreadsheet_umum: string;
}

export const SPREADSHEET_PENDAFTARAN: SpreadsheetJenjangConfig = {
  spreadsheet_smp_mts:
    "https://docs.google.com/spreadsheets/d/PLACEHOLDER_SPREADSHEET_SMP_MTS/edit?usp=sharing",
  spreadsheet_sma_ma:
    "https://docs.google.com/spreadsheets/d/PLACEHOLDER_SPREADSHEET_SMA_MA/edit?usp=sharing",
  spreadsheet_smp_sma:
    "https://docs.google.com/spreadsheets/d/PLACEHOLDER_SPREADSHEET_SMP_SMA/edit?usp=sharing",
  spreadsheet_umum:
    "https://docs.google.com/spreadsheets/d/PLACEHOLDER_SPREADSHEET_UMUM/edit?usp=sharing",
};

/**
 * Konfigurasi Grup Komunitas & Saluran Informasi Resmi PASCAL XV.
 * Digunakan pada banner CTA tepat di atas Footer.
 */
export interface KomunitasConfig {
  judul: string;
  subjudul: string;
  grup_whatsapp_url: string;
  saluran_info_url?: string;
}

export const KOMUNITAS_PASCAL: KomunitasConfig = {
  judul: "Bergabung ke Komunitas Resmi PASCAL XV",
  subjudul:
    "Dapatkan informasi teknis terbaru, pembaruan kuota cabang lomba, jadwal Technical Meeting, serta ruang tanya jawab langsung bersama panitia.",
  grup_whatsapp_url: "https://chat.whatsapp.com/DsgixfujdxXJoDYNhp6wiF",
};

export const TIMELINE_PASCAL: TimelineItem[] = [
  {
    fase: "Fase 01",
    tanggal: "12 Desember 2026 – 12 Januari 2027",
    judul: "Pendaftaran & Unduh Juknis",
    deskripsi:
      "Pendaftaran seluruh 29 cabang lomba kategori SMP/MTs, SMA/MA/SMK, SMP/SMA, dan Umum dibuka secara daring melalui Google Form resmi. Peserta wajib mempelajari Juknis.",
    mulai: "2026-12-12T00:00:00+07:00",
    selesai: "2027-01-12T23:59:59+07:00",
  },
  {
    fase: "Fase 02",
    tanggal: "14 Januari 2027",
    judul: "Technical Meeting (TM)",
    deskripsi:
      "Penjelasan teknis perlombaan, pengundian nomor urut tampil, dan sesi tanya jawab bersama dewan juri serta panitia.",
    mulai: "2027-01-14T00:00:00+07:00",
    selesai: "2027-01-14T23:59:59+07:00",
  },
  {
    fase: "Fase 03",
    tanggal: "21 – 25 Januari 2027",
    judul: "Pelaksanaan Lomba",
    deskripsi:
      "Pembukaan resmi PASCAL XV di SMAN 10 Fajar Harapan Banda Aceh serta rangkaian pelaksanaan seluruh cabang perlombaan.",
    mulai: "2027-01-21T00:00:00+07:00",
    selesai: "2027-01-25T23:59:59+07:00",
  },
  {
    fase: "Fase 04",
    tanggal: "25 Januari 2027",
    judul: "Pengumuman Pemenang",
    deskripsi:
      "Pengumuman para juara seluruh cabang lomba, penutupan PASCAL XV Wonderful Indonesia - Cultural, serta penyerahan piala dan penghargaan.",
    mulai: "2027-01-25T00:00:00+07:00",
    selesai: "2027-01-25T23:59:59+07:00",
  },
];

export const FAQ_PASCAL: FaqItem[] = [
  {
    pertanyaan: "Siapa saja yang boleh mendaftar di PASCAL XV?",
    jawaban:
      "PASCAL XV terbagi ke dalam 4 kategori perlombaan: siswa/siswi aktif tingkat SMP/MTs (12 lomba), SMA/MA/SMK sederajat (11 lomba), kategori gabungan SMP/SMA (Trivia Quiz, Ranking 1, Desain Poster), serta kategori Umum (Band, Esai, Fotografi).",
  },
  {
    pertanyaan: "Bagaimana cara mendaftar cabang lomba?",
    jawaban:
      "Pilih tab kategorimu (SMP/MTs, SMA/MA, SMP/SMA, atau Umum) pada bagian Daftar Cabang Lomba, klik kartu lomba untuk membaca syarat lengkap, lalu klik tombol 'Daftar via Google Form'.",
  },
  {
    pertanyaan: "Apakah satu sekolah boleh mengirim lebih dari satu peserta atau tim?",
    jawaban:
      "Tergantung cabang lombanya. Setiap cabang memiliki ketentuan utusan per sekolah dan batas kuota masing-masing sesuai Juknis (misalnya KOMSI maks. 50 peserta/bidang, C2FH maks. 60 peserta, atau cabang beregu 1–2 tim/sekolah), sedangkan lomba karya daring seperti Baca Puisi, Film Pendek, Desain Poster, Esai, dan Fotografi tidak dibatasi kuotanya. Cek detail kuota pada masing-masing kartu lomba.",
  },
  {
    pertanyaan: "Di mana peserta mendapatkan pengumuman terbaru setelah mendaftar?",
    jawaban:
      "Peserta dan pendamping sangat disarankan bergabung ke Grup Komunitas WhatsApp PASCAL XV melalui tombol komunitas di bagian bawah halaman ini untuk menerima pembaruan jadwal dan informasi Technical Meeting.",
  },
];
