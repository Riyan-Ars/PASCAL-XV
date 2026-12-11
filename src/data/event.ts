export interface TimelineItem {
  fase: string;
  tanggal: string;
  judul: string;
  deskripsi: string;
  status: "active" | "upcoming";
}

export interface FaqItem {
  pertanyaan: string;
  jawaban: string;
}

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
    tanggal: "1 – 20 Januari 2027",
    judul: "Pembukaan Pendaftaran & Unduh Juknis",
    deskripsi:
      "Pendaftaran seluruh 29 cabang lomba kategori SMP/MTs, SMA/MA/SMK, SMP/SMA, dan Umum dibuka secara daring melalui Google Form resmi. Peserta wajib mempelajari Juknis.",
    status: "active",
  },
  {
    fase: "Fase 02",
    tanggal: "25 Januari 2027",
    judul: "Technical Meeting (TM)",
    deskripsi:
      "Penjelasan teknis perlombaan, pengundian nomor urut tampil, dan sesi tanya jawab bersama dewan juri serta panitia.",
    status: "upcoming",
  },
  {
    fase: "Fase 03",
    tanggal: "1 – 3 Februari 2027",
    judul: "Opening Ceremony & Babak Penyisihan",
    deskripsi:
      "Pembukaan resmi PASCAL XV di SMAN 10 Fajar Harapan Banda Aceh serta pelaksanaan babak penyisihan seluruh cabang lomba.",
    status: "upcoming",
  },
  {
    fase: "Fase 04",
    tanggal: "4 – 5 Februari 2027",
    judul: "Babak Final, Closing & Penganugerahan",
    deskripsi:
      "Babak final, penampilan puncak Nusantara Vibrant Heritage, dan penyerahan piala serta hadiah kepada para juara.",
    status: "upcoming",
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
      "Tergantung cabang lombanya. Pada cabang seperti KOMSI dan C2FH jumlah peserta tidak dibatasi, sedangkan cabang beregu seperti PEDC, PIDC, Ratoh Jaroe, Cerdas Cermat, dan Tajhiz Mayit mengikuti batas kuota per sekolah sesuai Juknis.",
  },
  {
    pertanyaan: "Di mana peserta mendapatkan pengumuman terbaru setelah mendaftar?",
    jawaban:
      "Peserta dan pendamping sangat disarankan bergabung ke Grup Komunitas WhatsApp PASCAL XV melalui tombol komunitas di bagian bawah halaman ini untuk menerima pembaruan jadwal dan informasi Technical Meeting.",
  },
];
