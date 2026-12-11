import { SPREADSHEET_PENDAFTARAN } from "@/data/event";

export type TingkatKategori = "SMP/MTs" | "SMA/MA" | "SMP/SMA" | "Umum";

export interface LombaItem {
  id: string;
  nama: string;
  singkatan?: string;
  tingkat: string;
  kategori: TingkatKategori;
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
    case "SMP/MTs":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_smp_mts;
    case "SMA/MA":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_sma_ma;
    case "SMP/SMA":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_smp_sma;
    case "Umum":
      return SPREADSHEET_PENDAFTARAN.spreadsheet_umum;
  }
}

export const DAFTAR_LOMBA: LombaItem[] = [
  // ── 1. TINGKAT SMP/MTs (12 LOMBA) ──────────────────────────────────────────
  {
    id: "komsi-smp",
    nama: "Kompetisi Sains dan Inggris (KOMSI)",
    singkatan: "KOMSI Olimpiade Matematika Fisika Biologi IPS Bahasa Inggris",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Olimpiade terpadu tingkat SMP/MTs sederajat yang mencakup 5 bidang uji: Matematika, Fisika, Biologi, IPS, dan Bahasa Inggris.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Pilihan bidang perlombaan meliputi: Matematika, Fisika, Biologi, IPS, dan Bahasa Inggris.",
      "Perlombaan bersifat individu dan jumlah utusan peserta per sekolah tidak dibatasi.",
      "Melampirkan kartu pelajar atau surat keterangan aktif dari sekolah serta mematuhi ketentuan pada Juknis.",
    ],
    link_gform: "https://forms.gle/fnsgq2PHebAxspRr6",
    link_juknis:
      "https://drive.google.com/file/d/1uHY-IzxciM0dO9AHXwyYHtciKcIh7eHV/view?usp=drive_link",
  },
  {
    id: "c2fh-smp",
    nama: "Counting Contest Fajar Harapan (C2FH)",
    singkatan: "C2FH SMP",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Lomba cepat tepat berhitung ikonik Fajar Harapan untuk menguji kecepatan dan ketepatan numerik siswa SMP/MTs sederajat.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta per sekolah tidak dibatasi.",
      "Menilai kecepatan sekaligus ketepatan dalam menyelesaikan soal berhitung beruntun.",
    ],
    link_gform: "https://forms.gle/MEx5PuMiC7Q6MD718",
    link_juknis:
      "https://drive.google.com/file/d/1on3PzYnlviKhToRyzW02GdOqzktdjTtr/view?usp=drive_link",
  },
  {
    id: "mtq-smp",
    nama: "Musabaqah Tilawatil Qur’an (MTQ)",
    singkatan: "MTQ",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 18 Peserta",
    jenis_tim: "Individu",
    bidang: "Keagamaan",
    deskripsi:
      "Lomba seni baca Al-Qur'an dengan keindahan lagu, tajwid, dan fashahah bagi pelajar SMP/MTs se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Kuota terbatas sesuai ketentuan pada Juknis PASCAL XV.",
      "Berpakaian muslim/muslimah rapi dan sopan sesuai syariat.",
      "Maqra' bacaan mengacu pada ketentuan dalam Juknis.",
    ],
    link_gform: "https://forms.gle/XbvLkxqPqZeYvPTRA",
    link_juknis:
      "https://drive.google.com/file/d/1QHPrmwlD9-UiwSvmt8z4McBmaEJIXRuC/view?usp=drive_link",
  },
  {
    id: "mhq-3-juz-smp",
    nama: "Musabaqah Hifzhil Qur’an 3 Juz (MHQ)",
    singkatan: "MHQ 3 Juz",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Keagamaan",
    deskripsi:
      "Kompetisi hafalan Al-Qur'an kategori 3 Juz untuk menumbuhkan generasi Qur'ani berprestasi tingkat SMP/MTs.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Menguasai hafalan 3 Juz sesuai ketentuan Juknis (tahfidz, tajwid, dan fashahah).",
    ],
    link_gform: "https://forms.gle/W5nWJnYNThMMCFAZ9",
    link_juknis:
      "https://drive.google.com/file/d/1RejI169xt_vjyMhx3zZbEDEw8E5k0G_u/view?usp=drive_link",
  },
  {
    id: "english-speech-smp",
    nama: "English Speech",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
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
    link_gform: "https://forms.gle/mzJJie3NT5AYQEgQA",
    link_juknis:
      "https://drive.google.com/file/d/1k9kmbGUwUrrFtfbxnxCZcFTmGn6JQJla/view?usp=drive_link",
  },
  {
    id: "pidato-bahasa-aceh-smp",
    nama: "Pidato Bahasa Aceh",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Lomba pidato menggunakan Bahasa Aceh untuk melestarikan bahasa daerah, retorika santun, dan nilai-nilai kearifan Aceh.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Menggunakan Bahasa Aceh yang baik, santun, dan sesuai tema pada Juknis.",
    ],
    link_gform: "https://forms.gle/7b9gf1JuNmhJAwoe7",
    link_juknis:
      "https://drive.google.com/file/d/1vZP469GrhGmCAzdSPN3eGOJQwUZqEgbG/view?usp=drive_link",
  },
  {
    id: "story-telling-smp",
    nama: "Story Telling",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi bercerita dalam Bahasa Inggris dengan ekspresi, properti kreatif, dan penghayatan cerita rakyat Nusantara.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Diperbolehkan membawa properti pendukung yang aman sesuai ketentuan Juknis.",
    ],
    link_gform: "https://forms.gle/CaDWibb4E2fno7kp6",
    link_juknis:
      "https://drive.google.com/file/d/1JZep5eYomzD5skiqPdUUHVVGjU2FRPmb/view?usp=drive_link",
  },
  {
    id: "spelling-bee-smp",
    nama: "Spelling Bee",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Ajang ketangkasan mengeja kosakata Bahasa Inggris dengan cepat dan akurat untuk pelajar SMP/MTs.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Jumlah peserta tidak dibatasi.",
      "Terdiri dari babak penyisihan dan babak final lisan di atas panggung.",
    ],
    link_gform: "https://forms.gle/AVQKULMSNTyKej5e9",
    link_juknis:
      "https://drive.google.com/file/d/1DhZI_7Wth8ehmC6HP5Wt2-f6vczsGQ9v/view?usp=drive_link",
  },
  {
    id: "vocal-solo-smp",
    nama: "Vocal Solo",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 20 Peserta",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Ajang unjuk bakat tarik suara solo bagi pelajar SMP/MTs sederajat dengan pilihan lagu wajib dan lagu pilihan.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah dapat mengirimkan perwakilan sesuai kuota pada Juknis.",
      "Membawakan lagu sesuai daftar lagu resmi pada Juknis PASCAL XV.",
    ],
    link_gform: "https://forms.gle/u3PeFKriiMchgP5i9",
    link_juknis:
      "https://drive.google.com/file/d/1tR0T6VMmdEahNo9IJtuQ5k_GS9f_EDra/view?usp=drive_link",
  },
  {
    id: "baca-puisi-smp",
    nama: "Baca Puisi",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Seni & Budaya",
    deskripsi:
      "Lomba membaca puisi dengan penghayatan, vokal, dan ekspresi terbaik bagi siswa/siswi SMP/MTs sederajat.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat.",
      "Ketentuan naskah puisi dan teknis pelaksanaan mengacu pada Juknis PASCAL XV.",
      "Jumlah peserta tidak dibatasi.",
    ],
    link_gform: "https://forms.gle/x8uyou37dnqDpoWE6",
    link_juknis:
      "https://drive.google.com/file/d/1T8xTsT6AL2Oe235x8QcF2lidS9spsmbc/view?usp=sharing",
  },
  {
    id: "ratoh-jaroe-smp",
    nama: "Ratoh Jaroe",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (Maks. 15 Orang)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Lomba tari tradisional Aceh Ratoh Jaroe kategori SMP/MTs yang memadukan kekompakan gerak, syair syahir, dan tabuhan rapa'i.",
    syarat: [
      "Peserta merupakan siswi aktif SMP/MTs sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 tim sesuai jumlah personil pada Juknis.",
      "Mengenakan busana tari tradisional Aceh yang sopan dan serasi.",
    ],
    link_gform: "https://forms.gle/RFnjnEQZGkQDd7XeA",
    link_juknis:
      "https://drive.google.com/file/d/1RO8GPurs3oLt0bTY3vrW0HqnPa3_cxZL/view?usp=drive_link",
  },
  {
    id: "cerdas-cermat-smp",
    nama: "Cerdas Cermat AMIPA-Ing",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Sains & Akademik",
    deskripsi:
      "Lomba Cerdas Cermat beregu tingkat SMP/MTs mencakup bidang Agama, Matematika, IPA, dan Bahasa Inggris.",
    syarat: [
      "Peserta merupakan siswa/siswi SMP/MTs sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah mengirimkan tim beranggotakan 3 peserta.",
      "Materi mencakup Agama, Matematika, IPA, dan Bahasa Inggris.",
    ],
    link_gform: "https://forms.gle/BxNTS7uNsH9SniZ4A",
    link_juknis:
      "https://drive.google.com/file/d/1zlA4YxuHeo-p3xxrjitqRt-end8tyoaF/view?usp=drive_link",
  },

  // ── 2. TINGKAT SMA/MA/SMK (11 LOMBA) ───────────────────────────────────────
  {
    id: "c2fh-sma",
    nama: "Counting Contest Fajar Harapan (C2FH)",
    singkatan: "C2FH SMA",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Lomba cepat tepat berhitung ikonik Fajar Harapan untuk menguji ketangkasan kalkulasi siswa SMA/MA/SMK sederajat.",
    syarat: [
      "Peserta merupakan siswa/siswi aktif SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Jumlah peserta per sekolah tidak dibatasi.",
      "Menilai kecepatan sekaligus ketepatan dalam menyelesaikan soal berhitung beruntun.",
    ],
    link_gform: "https://forms.gle/zwRV6MFGdni2Ldob7",
    link_juknis:
      "https://drive.google.com/file/d/1ZK5EU5VkRqRu1F4fPYzA35IZ12Q73xmV/view?usp=drivesdk",
  },
  {
    id: "vocal-solo-sma",
    nama: "Vocal Solo",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 20 Peserta",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Ajang unjuk bakat tarik suara solo bagi pelajar SMA/MA/SMK sederajat dengan pilihan lagu wajib dan lagu pilihan.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah dapat mengirimkan perwakilan sesuai kuota pada Juknis.",
      "Membawakan lagu sesuai daftar lagu resmi pada Juknis PASCAL XV.",
    ],
    link_gform: "https://forms.gle/ZsiLRbVM2uTgQQ7M7",
    link_juknis:
      "https://drive.google.com/file/d/1maj6RZ0w5sWlVAwfbCzHWnCmmyvsTARg/view?usp=drivesdk",
  },
  {
    id: "pedc-sma",
    nama: "PASCAL English Debate Championship (PEDC)",
    singkatan: "PEDC",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi debat Bahasa Inggris bergengsi antar SMA/MA/SMK se-Provinsi Aceh dengan format debat parlementer.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 tim yang terdiri dari 3 debater.",
      "Menggunakan format debat standar parlementer sesuai Juknis PEDC.",
    ],
    link_gform: "https://forms.gle/BBHAFFG3nxb1QB1GA",
    link_juknis:
      "https://drive.google.com/file/d/10PQojbMg_OZ0kWIziULsPG-n8IsOsCHj/view?usp=drivesdk",
  },
  {
    id: "pidc-sma",
    nama: "PASCAL Indonesia Debate Championship (PIDC)",
    singkatan: "PIDC",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi debat Bahasa Indonesia tingkat SMA/MA/SMK se-Provinsi Aceh untuk melatih berpikir kritis dan argumentasi.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 tim yang terdiri dari 3 debater.",
      "Mosi debat meliputi isu sosial, pendidikan, budaya Nusantara, dan kebijakan publik.",
    ],
    link_gform: "https://forms.gle/iJ5bbGXWKXRwjFf57",
    link_juknis:
      "https://drive.google.com/file/d/15r0FxaPuaXjurVWrk4NZflVFcEIT0_2Y/view?usp=drivesdk",
  },
  {
    id: "film-pendek-sma",
    nama: "Film Pendek",
    singkatan: "F2SN Short Movie",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Tim / Produksi",
    bidang: "Seni & Budaya",
    deskripsi:
      "Kompetisi produksi film pendek kreatif bagi pelajar SMA/MA/SMK sederajat dengan semangat Nusantara Vibrant Heritage.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat.",
      "Karya film bersifat orisinal, belum pernah menjuarai lomba serupa, dan bebas unsur SARA.",
      "Durasi serta teknis pengumpulan karya mengacu pada Juknis PASCAL XV.",
    ],
    link_gform: "https://forms.gle/C6oTDF93t7PDgMkF8",
    link_juknis:
      "https://drive.google.com/file/d/1D1Z5hVWxdsYA_52fQqFEkbp-qKcSN2zn/view?usp=drivesdk",
  },
  {
    id: "ratoh-jaroe-sma",
    nama: "Ratoh Jaroe",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (Maks. 15 Orang)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Lomba tari tradisional Aceh Ratoh Jaroe kategori SMA/MA/SMK yang memadukan kekompakan gerak, syair syahir, dan tabuhan rapa'i.",
    syarat: [
      "Peserta merupakan siswi aktif SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 tim sesuai jumlah personil pada Juknis.",
      "Mengenakan busana tari tradisional Aceh yang sopan dan serasi.",
    ],
    link_gform: "https://forms.gle/wzdN62ZbZc3cdXrUA",
    link_juknis:
      "https://drive.google.com/file/d/1utbssgAy2A-wdyqa4ZmCMhAL3h0oLlO5/view?usp=drivesdk",
  },
  {
    id: "syarhil-quran-sma",
    nama: "Syarhil Qur’an",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Keagamaan",
    deskripsi:
      "Lomba penyampaian isi kandungan Al-Qur'an secara terpadu melalui tilawah, terjemahan puitis, dan pensyarahan.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Setiap sekolah mengirimkan 1 grup terdiri dari 3 peserta (pensyarah, qari/qariah, dan sari tilawah).",
      "Tema syarahan mengacu pada daftar tema di Juknis.",
    ],
    link_gform: "https://forms.gle/vi1MarzPBNsEdx2s5",
    link_juknis:
      "https://drive.google.com/file/d/19ysO-5vztB2Did0CD8GDZqA5Fn3bXYZv/view?usp=drivesdk",
  },
  {
    id: "tajhiz-mayit-sma",
    nama: "Tajhiz Mayit",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (6–8 Putra)",
    bidang: "Keagamaan",
    deskripsi:
      "Perlombaan praktik penyelenggaraan jenazah secara syar'i meliputi memandikan, mengkafani, hingga menyalatkan.",
    syarat: [
      "Setiap sekolah mengirimkan 1 tim perwakilan sesuai ketentuan jumlah peserta pada Juknis.",
      "Peserta merupakan siswa aktif SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Wajib mengikuti Technical Meeting untuk penjelasan perlengkapan dan urutan tampil.",
    ],
    link_gform: "https://forms.gle/JBQsBPzHM6h3USAr9",
    link_juknis:
      "https://drive.google.com/file/d/1_salDPMKUUxmMePMMf238KozyCRAV2xB/view?usp=drivesdk",
  },
  {
    id: "rapai-geleng-sma",
    nama: "Rapa’i Geleng",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 12 Tim",
    jenis_tim: "Tim",
    bidang: "Seni & Budaya",
    deskripsi:
      "Perlombaan seni tari dan tabuhan musik tradisional Aceh Rapa'i Geleng tingkat SMA/MA/SMK se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa aktif SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Kuota terbatas sesuai ketentuan Juknis PASCAL XV.",
      "Membawa alat musik rapa'i masing-masing tim.",
    ],
    link_gform: "https://forms.gle/DotuzvJJS3p3MgUf6",
    link_juknis:
      "https://drive.google.com/file/d/1WeDvsc7qDOLSjVQ6m6cUqS-Fyhx4208H/view?usp=drivesdk",
  },
  {
    id: "cerdas-cermat-sma",
    nama: "Cerdas Cermat AMIPA-Ing",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "1 Tim / Sekolah",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Sains & Akademik",
    deskripsi:
      "Lomba Cerdas Cermat beregu tingkat SMA/MA/SMK mencakup bidang Agama, Matematika, IPA, dan Bahasa Inggris.",
    syarat: [
      "Peserta merupakan siswa/siswi SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah mengirimkan tim beranggotakan 3 peserta.",
      "Materi mencakup Agama, Matematika, IPA, dan Bahasa Inggris.",
    ],
    link_gform: "https://forms.gle/AjXjZgXb8WiWdwVv6",
    link_juknis:
      "https://drive.google.com/file/d/12e-CCeb4Nv6iLXmvN7nBBle-a6z6x4sM/view?usp=drivesdk",
  },
  {
    id: "tenis-meja-sma",
    nama: "Tenis Meja Tunggal Putra",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 2 / Sekolah",
    jenis_tim: "Individu Putra",
    bidang: "Olahraga & Umum",
    deskripsi:
      "Turnamen olahraga tenis meja nomor tunggal putra antar pelajar SMA/MA/SMK se-Provinsi Aceh.",
    syarat: [
      "Peserta merupakan siswa laki-laki SMA/MA/SMK sederajat se-Provinsi Aceh.",
      "Masing-masing sekolah dapat mengirimkan perwakilan sesuai batas kuota pada Juknis.",
      "Menggunakan pakaian olahraga lengkap dan membawa bet pribadi.",
    ],
    link_gform: "https://forms.gle/gwgxk7ZvLM4V67Ds6",
    link_juknis:
      "https://drive.google.com/file/d/1tysCCcHiWGY55Y7EkjEMB5sKXo9FpWdg/view?usp=drivesdk",
  },

  // ── 3. TINGKAT SMP/MTs & SMA/MA/SMK GABUNGAN (3 LOMBA) ─────────────────────
  {
    id: "trivia-quiz-gabungan",
    nama: "Trivia Quiz",
    tingkat: "SMP/MTs & SMA/MA/SMK",
    kategori: "SMP/SMA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu / Gabungan",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kuis pengetahuan umum interaktif gabungan pelajar SMP/MTs dan SMA/MA/SMK meliputi sains, sejarah, budaya Nusantara, dan isu terkini.",
    syarat: [
      "Perlombaan bersifat gabungan untuk siswa/siswi aktif SMP/MTs dan SMA/MA/SMK sederajat.",
      "Jumlah peserta tidak dibatasi.",
      "Membawa perangkat smartphone/gadget dengan koneksi stabil sesuai arahan panitia.",
    ],
    link_gform: "https://forms.gle/BHvPs8ze9xAEay8c8",
    link_juknis:
      "https://drive.google.com/file/d/1Of7AjghqbTViJzNpu1xipiIVl0UTHnoF/view?usp=drivesdk",
  },
  {
    id: "ranking-1-gabungan",
    nama: "Ranking 1",
    tingkat: "SMP/MTs & SMA/MA/SMK",
    kategori: "SMP/SMA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu / Gabungan",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi adu wawasan sistem gugur gabungan tingkat SMP/MTs dan SMA/MA/SMK untuk menemukan satu juara terbaik.",
    syarat: [
      "Terbuka secara gabungan bagi siswa/siswi SMP/MTs dan SMA/MA/SMK sederajat.",
      "Jumlah peserta tidak dibatasi.",
      "Peserta mengikuti sistem eliminasi langsung sesuai peraturan pada Juknis PASCAL XV.",
    ],
    link_gform: "https://forms.gle/YVSniCmSFckVD7gJ7",
    link_juknis:
      "https://drive.google.com/file/d/1XeuvuS-_HCbNrxeKqP0WxuNDcpbr6BPo/view?usp=drivesdk",
  },
  {
    id: "desain-poster-gabungan",
    nama: "Desain Poster",
    tingkat: "SMP/MTs & SMA/MA/SMK",
    kategori: "SMP/SMA",
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Seni & Budaya",
    deskripsi:
      "Kompetisi karya desain poster digital bertema Nusantara Vibrant Heritage untuk pelajar gabungan SMP/MTs dan SMA/MA/SMK.",
    syarat: [
      "Terbuka bagi siswa/siswi aktif SMP/MTs dan SMA/MA/SMK sederajat (kategori gabungan).",
      "Karya orisinal, bukan hasil generatif AI murni, serta belum pernah dipublikasikan pada lomba lain.",
      "Format ukuran dan pengumpulan file karya mengacu pada Juknis PASCAL XV.",
    ],
    link_gform: "https://forms.gle/8EfYk1HRTBkWQfsRA",
    link_juknis:
      "https://drive.google.com/file/d/1YSCtUAMPwpal3a9GuKN066p46i51nuDq/view?usp=drivesdk",
  },

  // ── 4. TINGKAT UMUM (3 LOMBA) ──────────────────────────────────────────────
  {
    id: "band-umum",
    nama: "Band",
    singkatan: "PASCAL Band Competition",
    tingkat: "Umum",
    kategori: "Umum",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 12 Tim",
    jenis_tim: "Tim / Grup Band",
    bidang: "Seni & Budaya",
    deskripsi:
      "PASCAL Band Competition bagi grup musik talenta muda kategori Umum dengan aransemen terbaik di panggung PASCAL XV.",
    syarat: [
      "Terbuka untuk kategori Umum sesuai batas ketentuan usia dan personil pada Juknis.",
      "Kuota tim terbatas sesuai pendaftaran tercepat yang memenuhi syarat.",
      "Membawakan lagu sesuai ketentuan teknis pada Juknis PASCAL XV.",
    ],
    link_gform: "https://forms.gle/5nV9RJnAtZ3PcvVw6",
    link_juknis:
      "https://drive.google.com/file/d/1RlmP-R2VUD-mA8yx7UyjGAYMlAQ6-CFZ/view?usp=drivesdk",
  },
  {
    id: "esai-umum",
    nama: "Esai",
    singkatan: "Lomba Esai Nasional",
    tingkat: "Umum",
    kategori: "Umum",
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi penulisan esai gagasan kritis dan solutif kategori Umum bertema kebudayaan, pendidikan, dan kemajuan Nusantara.",
    syarat: [
      "Terbuka untuk kategori Umum tingkat Nasional.",
      "Jumlah peserta tidak dibatasi.",
      "Naskah orisinal, bebas plagiarisme, dan ditulis sesuai sistematika pada Juknis.",
    ],
    link_gform: "https://forms.gle/z2pL5bQZDqqxN2LF7",
    link_juknis:
      "https://drive.google.com/file/d/1_ae4I93i5AUoW02fN6dxH4bttUNcUtPI/view?usp=drivesdk",
  },
  {
    id: "fotografi-umum",
    nama: "Fotografi",
    tingkat: "Umum",
    kategori: "Umum",
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu",
    bidang: "Seni & Budaya",
    deskripsi:
      "Lomba fotografi kategori Umum untuk mengabadikan keindahan visual dan keberagaman Nusantara Vibrant Heritage.",
    syarat: [
      "Terbuka untuk kalangan Umum tingkat Nasional.",
      "Jumlah peserta tidak dibatasi.",
      "Karya foto orisinal, belum pernah menjuarai lomba lain, dan menyertakan deskripsi karya sesuai Juknis.",
    ],
    link_gform: "https://forms.gle/ySFyWRprX3by3gNJA",
    link_juknis:
      "https://drive.google.com/file/d/155YqkWMa7YM-pD-JKh8MlVvUiG3z7Vn-/view?usp=drivesdk",
  },
];
