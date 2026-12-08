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
 * Konfigurasi 4 URL Spreadsheet / Link Form Rekap Pendaftaran per Jenjang.
 * Panitia dapat mengganti masing-masing URL di bawah ini sesuai jenjang.
 */
export interface SpreadsheetJenjangConfig {
  spreadsheet_sd_mi: string;
  spreadsheet_smp_mts: string;
  spreadsheet_sma_ma: string;
  spreadsheet_umum: string;
}

export const SPREADSHEET_PENDAFTARAN: SpreadsheetJenjangConfig = {
  spreadsheet_sd_mi:
    "https://docs.google.com/spreadsheets/d/PLACEHOLDER_SPREADSHEET_SD_MI/edit?usp=sharing",
  spreadsheet_smp_mts:
    "https://docs.google.com/spreadsheets/d/PLACEHOLDER_SPREADSHEET_SMP_MTS/edit?usp=sharing",
  spreadsheet_sma_ma:
    "https://docs.google.com/spreadsheets/d/PLACEHOLDER_SPREADSHEET_SMA_MA/edit?usp=sharing",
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
  saluran_info_url: string;
}

export const KOMUNITAS_PASCAL: KomunitasConfig = {
  judul: "Bergabung ke Komunitas Resmi PASCAL XV",
  subjudul:
    "Dapatkan informasi teknis terbaru, pembaruan kuota cabang lomba, jadwal Technical Meeting, serta ruang tanya jawab langsung bersama panitia.",
  grup_whatsapp_url:
    "https://chat.whatsapp.com/PLACEHOLDER_GRUP_KOMUNITAS_PASCAL_XV",
  saluran_info_url:
    "https://whatsapp.com/channel/PLACEHOLDER_SALURAN_INFO_PASCAL_XV",
};

export const TIMELINE_PASCAL: TimelineItem[] = [
  {
    fase: "Fase 01",
    tanggal: "1 – 20 Januari 2027",
    judul: "Pembukaan Pendaftaran & Unduh Juknis",
    deskripsi:
      "Pendaftaran seluruh cabang lomba jenjang SD/MI, SMP/MTs, SMA/MA, dan Umum dibuka secara daring. Peserta wajib mempelajari Juknis masing-masing cabang.",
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
      "PASCAL XV terbagi ke dalam 4 kategori jenjang: siswa/siswi aktif tingkat SD/MI, SMP/MTs, dan SMA/MA/SMK sederajat, serta kategori Umum untuk cabang lomba tingkat Provinsi Aceh maupun Nasional.",
  },
  {
    pertanyaan: "Bagaimana cara mendaftar cabang lomba?",
    jawaban:
      "Pilih tab jenjangmu (SD/MI, SMP/MTs, SMA/MA, atau Umum) pada bagian Cabang Lomba, klik kartu lomba untuk membaca syarat lengkap, lalu klik tombol pendaftaran resmi sesuai jenjang.",
  },
  {
    pertanyaan: "Apakah satu sekolah boleh mengirim lebih dari satu peserta atau tim?",
    jawaban:
      "Tergantung cabang lombanya. Pada cabang seperti Olimpiade dan C2FH jumlah peserta tidak dibatasi, sedangkan cabang beregu seperti PEDC, PIDC, Ratoh Jaroe, dan Tajhiz Mayyit dibatasi 1 tim per sekolah. Cek detail kuota pada masing-masing kartu lomba.",
  },
  {
    pertanyaan: "Di mana peserta mendapatkan pengumuman terbaru setelah mendaftar?",
    jawaban:
      "Peserta dan pendamping sangat disarankan bergabung ke Grup Komunitas WhatsApp PASCAL XV melalui tombol komunitas di bagian bawah halaman ini untuk menerima pembaruan jadwal dan informasi Technical Meeting.",
  },
];
