import { SPREADSHEET_PENDAFTARAN } from "@/data/event";

export type TingkatKategori = "SD/MI" | "SMP/MTs" | "SMA/MA" | "Umum";

export interface LombaItem {
  id: string;
  nama: string;
  singkatan?: string;
  tingkat: string;
  kategori: TingkatKategori[];
  cakupan: "Se-Provinsi Aceh" | "Nasional" | "Nasional (Daring)";
  kuota: string;
  jenis_tim: string;
  bidang:
    | "Sains & Akademik"
    | "Bahasa & Debat"
    | "Seni & Budaya"
    | "Keagamaan"
    | "Olahraga & Umum";
  deskripsi: string;
  syarat: string[];
  link_gform: string;
  link_juknis: string;
}

export const JUKNIS_UTAMA_URL =
  "https://drive.google.com/drive/folders/1F5GTNnkoo9tlMtOEMrLT6y9QQupFgN5X";

export function getSpreadsheetByJenjang(jenjang: TingkatKategori): string {
  switch (jenjang) {
    case "SD/MI":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_sd_mi;
    case "SMP/MTs":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_smp_mts;
    case "SMA/MA":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_sma_ma;
    case "Umum":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_umum;
  }
}

export const DAFTAR_LOMBA: LombaItem[] = [
  // ── JENJANG SD/MI ──────────────────────────────────────────────────────────
  {
    id: "olimpiade-matematika-sd",
    nama: "Olimpiade Matematika SD/MI",
    tingkat: "SD/MI",
    kategori: ["SD/MI"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi penalaran numerik dan pemecahan masalah matematika dasar bagi siswa/siswi SD/MI sederajat se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SD/MI sederajat se-Provinsi Aceh.",
      "Melampirkan surat keterangan aktif dari sekolah atau fotokopi rapor.",
      "Perlombaan bersifat individu dan jumlah utusan per sekolah tidak dibatasi.",
      "Membawa alat tulis pribadi serta hadir 30 menit sebelum ujian dimulai.",
    ],
    link_gform: "https://forms.gle/pascalxv-olimpiade-matematika-sd",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "olimpiade-ipa-sd",
    nama: "Olimpiade IPA SD/MI",
    tingkat: "SD/MI",
    kategori: ["SD/MI"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Ajang eksplorasi sains alam meliputi makhluk hidup, energi, bumi, dan fenomena sehari-hari untuk pelajar SD/MI.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SD/MI sederajat se-Provinsi Aceh.",
      "Jumlah peserta per sekolah tidak dibatasi.",
      "Tidak diperkenankan membawa buku catatan atau alat bantu elektronik saat ujian.",
    ],
    link_gform: "https://forms.gle/pascalxv-olimpiade-ipa-sd",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "mhq-juz-30-sd",
    nama: "Musabaqah Hifdzil Quran (MHQ) Juz 30",
    singkatan: "MHQ SD",
    tingkat: "SD/MI",
    kategori: ["SD/MI"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Keagamaan",
    deskripsi:
      "Perlombaan hafalan Al-Qur'an Juz 30 (Juz 'Amma) dengan penilaian kelancaran tahfidz, tajwid, dan adab bagi siswa SD/MI.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SD/MI sederajat se-Provinsi Aceh.",
      "Menguasai hafalan Juz 30 sesuai ketentuan pada Juknis PASCAL XV.",
      "Berpakaian muslim/muslimah rapi dan sopan sesuai syariat.",
    ],
    link_gform: "https://forms.gle/pascalxv-mhq-sd",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "spelling-bee-sd",
    nama: "Spelling Bee Junior",
    tingkat: "SD/MI",
    kategori: ["SD/MI"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi ketangkasan mengeja kosakata Bahasa Inggris dasar hingga menengah secara tepat dan percaya diri untuk tingkat SD/MI.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SD/MI sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Terdiri dari babak penyisihan dan babak final lisan di hadapan dewan juri.",
    ],
    link_gform: "https://forms.gle/pascalxv-spelling-bee-sd",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "mewarnai-nusantara-sd",
    nama: "Mewarnai & Kreasi Nusantara",
    tingkat: "SD/MI",
    kategori: ["SD/MI"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Seni & Budaya",
    deskripsi:
      "Lomba seni mewarnai bertema keberagaman budaya Nusantara Vibrant Heritage bagi siswa/siswi SD/MI.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SD/MI sederajat se-Provinsi Aceh.",
      "Membawa perlengkapan mewarnai dan meja lipat masing-masing.",
      "Kertas gambar resmi disediakan oleh panitia pada hari pelaksanaan.",
    ],
    link_gform: "https://forms.gle/pascalxv-mewarnai-sd",
    link_juknis: JUKNIS_UTAMA_URL,
  },

  // ── JENJANG SMP/MTs & LINTAS JENJANG ───────────────────────────────────────
  {
    id: "c2fh",
    nama: "Counting Contest Fajar Harapan (C2FH)",
    singkatan: "C2FH",
    tingkat: "SD/MI, SMP/MTs & SMA/MA",
    kategori: ["SD/MI", "SMP/MTs", "SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Lomba cepat tepat berhitung ikonik Fajar Harapan dengan kategori terpisah untuk jenjang SD/MI, SMP/MTs, dan SMA/MA sederajat.",
    syarat: [
      "Terbuka bagi siswa/siswi SD/MI, SMP/MTs, dan SMA/MA/SMK sederajat se-Provinsi Aceh (soal dibedakan per jenjang).",
      "Jumlah peserta tidak dibatasi.",
      "Menilai kecepatan sekaligus ketepatan dalam menyelesaikan soal berhitung beruntun.",
    ],
    link_gform: "https://forms.gle/pascalxv-c2fh",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "olimpiade-matematika",
    nama: "Olimpiade Matematika",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Ajang kompetisi penalaran dan pemecahan masalah matematika tingkat SMP/MTs sederajat se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Melampirkan kartu pelajar atau surat keterangan aktif dari sekolah.",
      "Perlombaan bersifat individu dan jumlah peserta per sekolah tidak dibatasi.",
      "Membawa alat tulis pribadi serta mematuhi tata tertib ruang ujian.",
    ],
    link_gform: "https://forms.gle/pascalxv-olimpiade-matematika",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "olimpiade-fisika",
    nama: "Olimpiade Fisika",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi sains bidang Fisika untuk menguji pemahaman konsep, analisis fenomena alam, dan perhitungan ilmiah.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Tidak diperkenankan menggunakan kalkulator atau alat bantu hitung elektronik kecuali diizinkan juri.",
    ],
    link_gform: "https://forms.gle/pascalxv-olimpiade-fisika",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "olimpiade-biologi",
    nama: "Olimpiade Biologi",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi sains bidang Biologi yang mencakup ekologi, anatomi, fisiologi, dan biologi sel tingkat SMP/MTs.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Wajib mengikuti sesi registrasi ulang sebelum perlombaan dimulai.",
    ],
    link_gform: "https://forms.gle/pascalxv-olimpiade-biologi",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "olimpiade-bahasa-inggris",
    nama: "Olimpiade Bahasa Inggris",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Menguji kemampuan reading comprehension, grammar, vocabulary, dan analisis teks Bahasa Inggris tingkat SMP/MTs.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Dilarang membawa kamus atau perangkat terjemahan selama ujian berlangsung.",
    ],
    link_gform: "https://forms.gle/pascalxv-olimpiade-inggris",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "olimpiade-ips",
    nama: "Olimpiade IPS",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi Ilmu Pengetahuan Sosial meliputi sejarah, geografi, ekonomi, dan sosiologi Nusantara.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Mengisi formulir pendaftaran online dan mengunggah bukti pembayaran.",
    ],
    link_gform: "https://forms.gle/pascalxv-olimpiade-ips",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "mtq",
    nama: "Musabaqah Tilawatil Quran (MTQ)",
    singkatan: "MTQ",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 18 Peserta",
    jenis_tim: "Individu",
    bidang: "Keagamaan",
    deskripsi:
      "Lomba seni baca Al-Qur'an dengan keindahan lagu, tajwid, dan fashahah bagi pelajar SMP/MTs se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Kuota terbatas maksimal 18 orang peserta.",
      "Berpakaian muslim/muslimah rapi dan sopan sesuai syariat.",
      "Maqra' bacaan ditentukan sesuai ketentuan dalam Juknis PASCAL XV.",
    ],
    link_gform: "https://forms.gle/pascalxv-mtq",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "mhq-3-juz",
    nama: "Musabaqah Hifdzil Quran (MHQ) 3 Juz",
    singkatan: "MHQ",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Keagamaan",
    deskripsi:
      "Kompetisi hafalan Al-Qur'an kategori 3 Juz untuk menumbuhkan generasi Qur'ani berprestasi.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Menguasai hafalan 3 Juz sesuai ketentuan juknis (tahfidz, tajwid, dan kelancaran).",
    ],
    link_gform: "https://forms.gle/pascalxv-mhq",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "english-speech",
    nama: "English Speech",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Lomba pidato Bahasa Inggris bagi siswa SMP/MTs untuk mengasah kefasihan, intonasi, dan kepercayaan diri di panggung.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Durasi pidato dan pilihan topik mengikuti ketentuan pada Juknis.",
    ],
    link_gform: "https://forms.gle/pascalxv-english-speech",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "pidato-bahasa-aceh",
    nama: "Pidato Agama Bahasa Aceh",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Lomba pidato keagamaan menggunakan Bahasa Aceh untuk melestarikan bahasa daerah dan nilai-nilai Islami.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Menggunakan Bahasa Aceh yang baik, santun, dan sesuai kaidah dakwah.",
    ],
    link_gform: "https://forms.gle/pascalxv-pidato-aceh",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "storytelling",
    nama: "Storytelling",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi bercerita dalam Bahasa Inggris dengan ekspresi, properti kreatif, dan penghayatan cerita rakyat atau legenda.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Diperbolehkan membawa properti pendukung yang aman dan tidak mengganggu panggung.",
    ],
    link_gform: "https://forms.gle/pascalxv-storytelling",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "spelling-bee",
    nama: "Spelling Bee",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Ajang ketangkasan mengeja kosakata Bahasa Inggris dengan cepat dan akurat untuk pelajar SMP/MTs.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Terdiri dari babak penyisihan tertulis dan babak final lisan di atas panggung.",
    ],
    link_gform: "https://forms.gle/pascalxv-spelling-bee",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "clash-of-pascal",
    nama: "Clash Of Pascal (COP)",
    singkatan: "COP",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "50 Peserta (Seleksi)",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi adu kecerdasan, logika, dan ketangkasan strategi antar 50 pelajar terbaik SMP/MTs se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs se-Provinsi Aceh.",
      "Peserta mengikuti babak seleksi awal untuk menentukan 50 peserta terbaik.",
      "Menguji logika, numerik, memori, dan pengetahuan umum secara kompetitif.",
    ],
    link_gform: "https://forms.gle/pascalxv-cop",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "baca-puisi",
    nama: "Baca Puisi",
    tingkat: "SMP/MTs",
    kategori: ["SMP/MTs"],
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Seni & Budaya",
    deskripsi:
      "Lomba membaca puisi tingkat Nasional secara daring bagi siswa/siswi SMP/MTs sederajat seluruh Indonesia.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat tingkat Nasional.",
      "Dilaksanakan secara daring (pengumpulan karya video pembacaan puisi).",
      "Jumlah peserta tidak dibatasi.",
    ],
    link_gform: "https://forms.gle/pascalxv-baca-puisi",
    link_juknis: JUKNIS_UTAMA_URL,
  },

  // ── JENJANG SMA/MA (SMA/MA/SMK SEDERAJAT) ──────────────────────────────────
  {
    id: "syarhil-quran",
    nama: "Syarhil Quran",
    tingkat: "SMA/MA/SMK",
    kategori: ["SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Keagamaan",
    deskripsi:
      "Lomba penyampaian isi kandungan Al-Qur'an secara terpadu melalui tilawah, terjemahan puitis, dan pensyarahan.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 grup yang terdiri dari 3 peserta (pensyarah, qari/qariah, dan sari tilawah).",
      "Tema syarahan mengacu pada daftar tema di Juknis.",
    ],
    link_gform: "https://forms.gle/pascalxv-syarhil-quran",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "tajhiz-mayyit",
    nama: "Tajhiz Mayyit",
    tingkat: "SMA/MA/SMK",
    kategori: ["SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (6–8 Putra)",
    bidang: "Keagamaan",
    deskripsi:
      "Perlombaan praktik penyelenggaraan jenazah secara syar'i, meliputi memandikan, mengkafani, hingga menyalatkan.",
    syarat: [
      "Setiap sekolah mengirimkan 1 perwakilan tim yang terdiri dari 6–8 peserta.",
      "Peserta terdiri dari siswa laki-laki SMA/MA/SMK sederajat.",
      "Wajib mengikuti technical meeting untuk pembagian perlengkapan dan urutan tampil.",
    ],
    link_gform: "https://forms.gle/pascalxv-tajhiz-mayyit",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "pedc",
    nama: "PASCAL English Debate Championship (PEDC)",
    singkatan: "PEDC",
    tingkat: "SMA/MA/SMK",
    kategori: ["SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi debat Bahasa Inggris bergengsi antar SMA/MA/SMK se-Provinsi Aceh dengan format debat parlementer.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 grup yang terdiri dari 3 peserta.",
      "Menggunakan format debat standar parlementer sesuai Juknis PEDC.",
    ],
    link_gform: "https://forms.gle/pascalxv-pedc",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "pidc",
    nama: "PASCAL Indonesia Debate Championship (PIDC)",
    singkatan: "PIDC",
    tingkat: "SMA/MA/SMK",
    kategori: ["SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi debat Bahasa Indonesia tingkat SMA/MA/SMK se-Provinsi Aceh untuk melatih berpikir kritis dan argumentasi.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 grup yang terdiri dari 3 peserta.",
      "Mosi debat meliputi isu sosial, pendidikan, budaya Nusantara, dan kebijakan publik.",
    ],
    link_gform: "https://forms.gle/pascalxv-pidc",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "rapai-geleng",
    nama: "Rapai Geleng",
    tingkat: "SMA/MA/SMK",
    kategori: ["SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 12 Tim",
    jenis_tim: "Tim",
    bidang: "Seni & Budaya",
    deskripsi:
      "Perlombaan seni tari dan musik tradisional Aceh Rapai Geleng tingkat SMA/MA/SMK dengan kuota eksklusif 12 tim.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Kuota terbatas maksimal 12 tim pendaftar tercepat.",
      "Membawa alat musik rapa'i masing-masing tim.",
    ],
    link_gform: "https://forms.gle/pascalxv-rapai-geleng",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "f2sn",
    nama: "F2SN (Festival Film Short Nusantara)",
    singkatan: "F2SN",
    tingkat: "SMA/MA/SMK",
    kategori: ["SMA/MA"],
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Tim / Individu",
    bidang: "Seni & Budaya",
    deskripsi:
      "Kompetisi kreativitas audiovisual tingkat Nasional secara daring bagi pelajar SMA/MA/SMK seluruh Indonesia.",
    syarat: [
      "Terbuka untuk siswa/siswi SMA/MA/SMK sederajat tingkat Nasional secara daring.",
      "Jumlah peserta tidak dibatasi.",
      "Karya orisinal, tidak mengandung unsur SARA, dan sesuai tema Nusantara Vibrant Heritage.",
    ],
    link_gform: "https://forms.gle/pascalxv-f2sn",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "tenis-meja",
    nama: "Tenis Meja Tunggal Putra",
    tingkat: "SMA/MA/SMK",
    kategori: ["SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 2 / Sekolah",
    jenis_tim: "Individu Putra",
    bidang: "Olahraga & Umum",
    deskripsi:
      "Turnamen olahraga tenis meja nomor tunggal putra antar pelajar SMA/MA/SMK se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa laki-laki SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah dapat mengirimkan maksimal 2 perwakilan peserta.",
      "Menggunakan pakaian olahraga lengkap dan membawa bet pribadi.",
    ],
    link_gform: "https://forms.gle/pascalxv-tenis-meja",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "ratoh-jaroe",
    nama: "Ratoh Jaroe",
    tingkat: "SMP/MTs & SMA/MA",
    kategori: ["SMP/MTs", "SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (Maks. 15 Orang)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Lomba tari tradisional Aceh Ratoh Jaroe yang memadukan kekompakan gerak, syair syahir, dan tabuhan rapa'i.",
    syarat: [
      "Terbuka untuk siswa/siswi SMP/MTs dan SMA/MA/SMK sederajat se-Provinsi Aceh (kategori terpisah).",
      "Setiap sekolah mengirimkan 1 grup maksimal 15 orang (termasuk syahir dan pemusik).",
      "Mengenakan busana tari tradisional Aceh yang sopan dan serasi.",
    ],
    link_gform: "https://forms.gle/pascalxv-ratoh-jaroe",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "vocal-solo",
    nama: "Vocal Solo",
    tingkat: "SMP/MTs & SMA/MA",
    kategori: ["SMP/MTs", "SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 20 Peserta",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Ajang unjuk bakat tarik suara solo bagi pelajar SMP/MTs dan SMA/MA/SMK dengan pilihan lagu wajib & pilihan.",
    syarat: [
      "Terbuka untuk siswa/siswi SMP/MTs dan SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah dapat mengirimkan maksimal 2 perwakilan.",
      "Kuota keseluruhan maksimal 20 orang peserta.",
    ],
    link_gform: "https://forms.gle/pascalxv-vocal-solo",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "trivia-quiz",
    nama: "Trivia Quiz",
    tingkat: "SMP/MTs & SMA/MA",
    kategori: ["SMP/MTs", "SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kuis pengetahuan umum interaktif meliputi sains, sejarah, budaya Nusantara, dan isu terkini.",
    syarat: [
      "Diikuti oleh siswa/siswi SMP/MTs dan SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Membawa perangkat smartphone/gadget dengan koneksi stabil jika dibutuhkan pada babak penyisihan.",
    ],
    link_gform: "https://forms.gle/pascalxv-trivia-quiz",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "cerdas-cermat",
    nama: "Cerdas Cermat A-MIPA-Ing",
    tingkat: "SMP/MTs & SMA/MA",
    kategori: ["SMP/MTs", "SMA/MA"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Sains & Akademik",
    deskripsi:
      "Lomba Cerdas Cermat beregu mencakup bidang Agama, Matematika, IPA, dan Bahasa Inggris.",
    syarat: [
      "Diikuti oleh siswa/siswi SMP/MTs dan SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah mengirimkan 1 grup yang terdiri dari 3 peserta.",
      "Materi mencakup Agama, Matematika, IPA, dan Bahasa Inggris.",
    ],
    link_gform: "https://forms.gle/pascalxv-cerdas-cermat",
    link_juknis: JUKNIS_UTAMA_URL,
  },

  // ── KATEGORI UMUM ──────────────────────────────────────────────────────────
  {
    id: "fotografi",
    nama: "Fotografi Nusantara",
    tingkat: "Umum",
    kategori: ["Umum"],
    cakupan: "Nasional",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Olahraga & Umum",
    deskripsi:
      "Lomba fotografi tingkat Nasional untuk menangkap keindahan dan keberagaman Nusantara Vibrant Heritage.",
    syarat: [
      "Terbuka untuk kalangan umum tingkat Nasional.",
      "Jumlah peserta tidak dibatasi.",
      "Karya orisinal, belum pernah dipublikasikan untuk lomba lain, dan menyertakan caption cerita foto.",
    ],
    link_gform: "https://forms.gle/pascalxv-fotografi",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "esai",
    nama: "Lomba Esai Nasional",
    tingkat: "Umum",
    kategori: ["Umum"],
    cakupan: "Nasional",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi penulisan esai ilmiah populer tingkat Nasional bagi generasi muda dengan gagasan solutif.",
    syarat: [
      "Terbuka untuk kalangan umum tingkat Nasional.",
      "Jumlah peserta tidak dibatasi.",
      "Naskah bebas plagiarisme dan ditulis sesuai format penulisan pada Juknis.",
    ],
    link_gform: "https://forms.gle/pascalxv-esai",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "pascal-band",
    nama: "PASCAL Band Competition",
    tingkat: "Umum (Maks. 25 Tahun)",
    kategori: ["Umum"],
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 12 Tim",
    jenis_tim: "Tim (5 Personil)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Festival musik band bagi talenta muda maksimal usia 25 tahun se-Provinsi Aceh dengan formasi band lengkap.",
    syarat: [
      "Terbuka untuk kalangan umum maksimal usia 25 tahun se-Provinsi Aceh.",
      "Kuota terbatas maksimal 12 tim.",
      "Setiap grup beranggotakan Vokalis, Pianis/Keyboardist, Bassist, Gitaris, dan Drummer.",
    ],
    link_gform: "https://forms.gle/pascalxv-band",
    link_juknis: JUKNIS_UTAMA_URL,
  },
  {
    id: "ranking-1",
    nama: "Ranking 1",
    tingkat: "Pelajar & Umum",
    kategori: ["SMP/MTs", "SMA/MA", "Umum"],
    cakupan: "Nasional",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi adu wawasan sistem gugur untuk menemukan satu pemenang terbaik dari seluruh peserta.",
    syarat: [
      "Terbuka bagi pelajar dan kalangan umum sesuai ketentuan babak penyisihan.",
      "Jumlah peserta tidak dibatasi.",
      "Peserta wajib membawa papan tulis mini dan spidol atau mengikuti instruksi panitia.",
    ],
    link_gform: "https://forms.gle/pascalxv-ranking-1",
    link_juknis: JUKNIS_UTAMA_URL,
  },
];
