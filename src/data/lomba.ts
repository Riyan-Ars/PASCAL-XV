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
  // SMP/MTs (12 cabang)
  {
    id: "komsi-smp",
    nama: "Kompetisi Sains, Inggris dan IPS (KOMSI)",
    singkatan: "KOMSI Olimpiade Matematika Fisika Biologi IPS Bahasa Inggris",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 50 / Bidang",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi tertulis berbasis LJK pilihan ganda tingkat SMP/MTs sederajat yang menguji penguasaan konsep pada salah satu dari lima bidang studi: Matematika, Fisika, Biologi, Bahasa Inggris, atau IPS.",
    syarat: [
      "Siswa/i aktif SMP/MTs sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Bidang lomba meliputi Matematika (30 soal), Fisika (30 soal), Biologi (40 soal), Bahasa Inggris (50 soal), dan IPS (50 soal); peserta hanya boleh memilih 1 mata pelajaran.",
      "Kuota terbatas maksimal 50 peserta untuk setiap bidang studi.",
      "Ujian tertulis LJK pilihan ganda berdurasi 90 menit (Benar +4, Salah -1, Kosong 0) tanpa alat komunikasi/smartwatch.",
      "Biaya pendaftaran sebesar Rp50.000,-/orang.",
    ],
    link_gform: "https://forms.gle/fnsgq2PHebAxspRr6",
    link_juknis:
      "https://drive.google.com/file/d/1yVVQR0qYdubquFisC_vzKM9ksNp82hyw/view?usp=drivesdk",
  },
  {
    id: "c2fh-smp",
    nama: "Counting Contest Fajar Harapan (C2FH)",
    singkatan: "C2FH SMP",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 60 Peserta",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi hitung cepat berjenjang melalui Babak Penyisihan, Semifinal, dan Final bagi siswa SMP/MTs sederajat yang menilai ketepatan jawaban terbanyak dalam batas waktu singkat.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Kuota maksimal 60 peserta (tersedia pendaftaran on the spot pada hari lomba selama kuota masih tersedia).",
      "Terdiri atas Babak Penyisihan (20 soal, 8 menit), Semifinal (17 soal, 7 menit), dan Final (15 soal, 5 menit).",
      "Wajib daftar ulang minimal 15 menit sebelum lomba dan hanya diperbolehkan membawa alat tulis ke ruang lomba.",
      "Biaya pendaftaran sebesar Rp25.000,-/orang.",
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
    kuota: "Maks. 20 Peserta",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Keagamaan",
    deskripsi:
      "Perlombaan seni baca Al-Qur'an tingkat SMP/MTs sederajat dengan penilaian meliputi aspek fashahah, ketepatan tajwid, variasi lagu tilawah, serta kualitas suara.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Maksimal 2 peserta per sekolah dengan kuota total terbatas untuk 20 pendaftar tercepat.",
      "Maqra' diserahkan kepada panitia dan pengambilan nomor undian dilakukan pada saat Technical Meeting.",
      "Durasi penampilan maksimal 6 menit dengan mengenakan busana muslim/muslimah yang rapi dan sopan.",
      "Biaya pendaftaran sebesar Rp80.000,-/orang.",
    ],
    link_gform: "https://forms.gle/XbvLkxqPqZeYvPTRA",
    link_juknis:
      "https://drive.google.com/file/d/1qtkpn5XuUVWgcRRr6fyPooCD62TqShWc/view?usp=drivesdk",
  },
  {
    id: "mhq-3-juz-smp",
    nama: "Musabaqah Hifzhil Qur’an 3 Juz (MHQ)",
    singkatan: "MHQ 3 Juz",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 30 Peserta",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Keagamaan",
    deskripsi:
      "Musabaqah hafalan Al-Qur'an kategori Juz 1, 2, dan 3 bagi pelajar SMP/MTs sederajat dengan sistem paket soal sambung ayat di hadapan dewan juri.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Maksimal 2 peserta per sekolah dengan kuota total terbatas untuk 30 pendaftar tercepat.",
      "Materi hafalan mencakup Juz 1, 2, dan 3 (1 paket terdiri atas 3 soal dengan panjang bacaan 5–6 baris per soal).",
      "Wajib mengikuti Technical Meeting untuk penyerahan maqra' dan undian, serta dilarang membawa mushaf Al-Qur'an saat tampil.",
      "Biaya pendaftaran sebesar Rp60.000,-/orang.",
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
    kuota: "Maks. 20 Peserta",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi pidato Bahasa Inggris tanpa teks bagi siswa SMP/MTs sederajat yang menilai relevansi tema, alur argumentasi, intonasi, diksi, artikulasi, dan retorika.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (melampirkan KTS atau Surat Keterangan Kepala Sekolah) dengan kuota 20 peserta.",
      "Naskah Bahasa Inggris disusun mandiri sesuai pilihan tema resmi, diketik di kertas A4 (Times New Roman 12pt, spasi 1,5), dan diserahkan saat TM.",
      "Durasi pidato 6–7 menit (dispensasi maksimal 15 detik) tanpa diperkenankan membawa teks saat tampil.",
      "Mengenakan pakaian sopan berlengan panjang dan sepatu tertutup sesuai ketentuan pada Juknis.",
      "Biaya pendaftaran sebesar Rp60.000,-/orang.",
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
    kuota: "Maks. 20 Peserta",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Perlombaan pidato berbahasa Aceh bertema kebudayaan dan kearifan lokal bagi siswa SMP/MTs sederajat dengan penilaian pada relevansi isi, argumentasi, diksi Bahasa Aceh, artikulasi, serta retorika.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (melampirkan KTS atau Surat Keterangan Kepala Sekolah) dengan kuota 20 peserta.",
      "Naskah Bahasa Aceh disusun mandiri sesuai pilihan tema resmi, diketik di kertas A4 (Times New Roman 12pt, spasi 1,5), dan diserahkan saat TM.",
      "Durasi pidato 6–7 menit (dispensasi maksimal 15 detik) tanpa diperkenankan membawa naskah saat tampil.",
      "Mengenakan pakaian rapi berlengan panjang dan sepatu tertutup sesuai ketentuan pada Juknis.",
      "Biaya pendaftaran sebesar Rp60.000,-/orang.",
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
    kuota: "Maks. 25 Peserta",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi bercerita dalam Bahasa Inggris bertema 'Wonderful Indonesia – Kebudayaan' yang menilai ketepatan pelafalan (pronunciation), kelancaran (fluency), ekspresi, serta penggunaan kostum dan properti.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (maksimal 2 orang/sekolah, kuota total 25 peserta) dengan KTS & Surat Keterangan Aktif.",
      "Tema cerita: 'Wonderful Indonesia – Kebudayaan' (karya asli bukan plagiat/AI, wajib menyerahkan 3 rangkap naskah A4 saat TM).",
      "Durasi penampilan 6 menit tanpa membawa teks; diperbolehkan memakai kostum, properti pendukung, dan background music.",
      "Wajib mengikuti Technical Meeting dan hadir di lokasi lomba maksimal 30 menit sebelum dimulai.",
      "Biaya pendaftaran sebesar Rp60.000,-/orang.",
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
    kuota: "Maks. 100 Peserta",
    jenis_tim: "Individu",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kompetisi mengeja kosakata Bahasa Inggris secara lisan berpedoman pada kamus Merriam-Webster (American English) melalui empat babak bertahap hingga Final Round.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (melampirkan KTS atau Surat Keterangan Kepala Sekolah) dengan kuota 100 peserta.",
      "Mengacu pada kamus Merriam-Webster (American English pronunciation) tanpa diperbolehkan mengeja ulang huruf (re-spell).",
      "Perlombaan terdiri atas 4 babak: Preliminary, Quarter-Final, Semi-Final, dan Final Round.",
      "Wajib mengenakan seragam sekolah, mengikuti Technical Meeting, dan daftar ulang minimal 15 menit sebelum lomba.",
      "Biaya pendaftaran sebesar Rp40.000,-/orang.",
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
    kuota: "Maks. 2 / Sekolah",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Perlombaan menyanyi solo kategori putra dan putri tingkat SMP/MTs sederajat dengan penilaian pada teknik vokal, harmonisasi musik pengiring, penjiwaan lagu, dan penguasaan panggung.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Masing-masing sekolah diperbolehkan mengirimkan maksimal 2 perwakilan (1 laki-laki dan 1 perempuan).",
      "Membawakan 1 lagu wajib dan 1 lagu pilihan sesuai daftar resmi panitia dengan durasi maksimal 10 menit (iringan minus one via flashdisk/USB).",
      "Mengenakan baju muslim modern yang sopan serta wajib mengikuti Technical Meeting.",
      "Biaya pendaftaran sebesar Rp75.000,-/orang.",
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
      "Perlombaan pembacaan puisi secara daring melalui rekaman video one take dari daftar puisi pilihan panitia dengan penilaian pada interpretasi makna, teknik vokal, dan ekspresi pembawaan.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (Kartu Pelajar / Surat Keterangan Siswa, jumlah peserta per sekolah tidak dibatasi).",
      "Membawakan 1 puisi pilihan resmi panitia dalam rekaman video one take (no cut, tanpa edit, tanpa iringan musik maupun kostum khusus).",
      "Format video minimal MP4 kualitas HD (720p) dengan rasio 16:9 (landscape) diunggah melalui Google Drive panitia.",
      "Berpenampilan rapi dan sopan saat pembacaan puisi.",
      "Biaya pendaftaran sebesar Rp65.000,-/orang.",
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
    kuota: "Maks. 10 Tim",
    jenis_tim: "Tim (Maks. 16 Orang)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Perlombaan tari tradisional Aceh Ratoh Jaroe beregu satu putaran tingkat SMP/MTs sederajat yang menilai keselarasan wiraga, wirasa, wirama, kekompakan gerak dan syair, serta kerapian busana.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (melampirkan fotokopi Kartu Pelajar/KTS, kecuali pemusik/syahi).",
      "Maksimal 1 tim per sekolah beranggotakan maksimal 16 orang (termasuk syahi dan pemusik), dengan kuota terbatas 10 tim.",
      "Perlombaan dilaksanakan 1 putaran dengan durasi penampilan 7–13 menit serta kostum rapi sesuai norma Islam.",
      "Perwakilan wajib mengikuti Technical Meeting didampingi guru pendamping dan hadir 30 menit sebelum lomba.",
      "Biaya pendaftaran sebesar Rp200.000,-/tim.",
    ],
    link_gform: "https://forms.gle/RFnjnEQZGkQDd7XeA",
    link_juknis:
      "https://drive.google.com/file/d/1RO8GPurs3oLt0bTY3vrW0HqnPa3_cxZL/view?usp=drive_link",
  },
  {
    id: "cerdas-cermat-smp",
    nama: "Cerdas Cermat MIPA-Ing",
    singkatan: "CC MIPAING MIPA-ING Cerdas Cermat",
    tingkat: "SMP/MTs",
    kategori: "SMP/MTs",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 16 Tim",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi adu ketangkasan akademik beregu tingkat SMP/MTs sederajat melalui Babak Pemerataan, Babak Rebutan, dan Babak Final mencakup Matematika, Fisika, Biologi, Bahasa Inggris, dan Agama.",
    syarat: [
      "Siswa/i SMP/MTs sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Satu tim terdiri atas 3 orang; setiap sekolah maksimal mengirimkan 2 tim dengan kuota total dibatasi 16 tim.",
      "Materi perlombaan meliputi Matematika, Fisika, Biologi, Bahasa Inggris, dan Agama (Babak Pemerataan, Rebutan, dan Final).",
      "Wajib mengikuti Technical Meeting, hadir 15 menit sebelum acara, serta dilarang membawa alat hitung maupun alat komunikasi.",
      "Biaya pendaftaran sebesar Rp150.000,-/tim.",
    ],
    link_gform: "https://forms.gle/BxNTS7uNsH9SniZ4A",
    link_juknis:
      "https://drive.google.com/file/d/1zlA4YxuHeo-p3xxrjitqRt-end8tyoaF/view?usp=drive_link",
  },

  // SMA/MA/SMK (11 cabang)
  {
    id: "c2fh-sma",
    nama: "Counting Contest Fajar Harapan (C2FH)",
    singkatan: "C2FH SMA",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 60 Peserta",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi hitung cepat berjenjang melalui Babak Penyisihan, Semifinal, dan Final bagi siswa SMA/MA/SMK sederajat yang menguji ketepatan kalkulasi dalam durasi singkat.",
    syarat: [
      "Siswa/i SMA/MA/SMK sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Kuota maksimal 60 peserta (tersedia pendaftaran on the spot pada hari lomba selama kuota masih tersedia).",
      "Terdiri atas Babak Penyisihan (20 soal, 8 menit), Semifinal (17 soal, 7 menit), dan Final (15 soal, 5 menit).",
      "Wajib daftar ulang minimal 15 menit sebelum lomba dan hanya diperbolehkan membawa alat tulis ke ruang lomba.",
      "Biaya pendaftaran sebesar Rp25.000,-/orang.",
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
    kuota: "Maks. 2 / Sekolah",
    jenis_tim: "Individu (Maks. 2/Sekolah)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Perlombaan menyanyi solo kategori putra dan putri tingkat SMA/MA/SMK sederajat dengan penilaian pada teknik vokal, harmonisasi musik pengiring, penjiwaan lagu, dan penguasaan panggung.",
    syarat: [
      "Siswa/i SMA/MA/SMK sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Masing-masing sekolah diperbolehkan mengirimkan maksimal 2 perwakilan (1 laki-laki dan 1 perempuan).",
      "Membawakan 1 lagu wajib dan 1 lagu pilihan sesuai daftar resmi panitia dengan durasi maksimal 8 menit (iringan minus one via flashdisk/USB).",
      "Mengenakan baju muslim modern yang sopan serta wajib mengikuti Technical Meeting.",
      "Biaya pendaftaran sebesar Rp80.000,-/orang.",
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
    kuota: "Maks. 16 Tim Utama",
    jenis_tim: "Tim (3 Debater)",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kejuaraan debat Bahasa Inggris tingkat SMA/MA/SMK sederajat berformat Asian Parliamentary Debate melalui babak Preliminary hingga sistem gugur (Knockout) dengan mosi impromptu.",
    syarat: [
      "Siswa/i SMA/MA/SMK sederajat perwakilan resmi sekolah (melampirkan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Setiap tim terdiri atas 3 debater; sekolah boleh mengirim maksimal 2 tim (1 tim utama & 1 waiting list, kuota 16 tim utama).",
      "Menggunakan format Asian Parliamentary Debate dengan Impromptu Motion (waktu Case Building 20 menit).",
      "Wajib mengikuti Technical Meeting dan hadir minimal 30 menit sebelum pertandingan dimulai.",
      "Biaya pendaftaran sebesar Rp250.000,-/tim.",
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
    kuota: "Maks. 16 Tim Utama",
    jenis_tim: "Tim (3 Debater)",
    bidang: "Bahasa & Debat",
    deskripsi:
      "Kejuaraan debat Bahasa Indonesia tingkat SMA/MA/SMK sederajat berformat Asian Parliamentary Debate melalui babak Preliminary dan sistem gugur (Knockout) dengan mosi impromptu.",
    syarat: [
      "Siswa/i SMA/MA/SMK sederajat perwakilan resmi sekolah (melampirkan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Setiap tim terdiri atas 3 debater; sekolah boleh mengirim maksimal 2 tim (1 tim utama & 1 waiting list, kuota 16 tim utama).",
      "Menggunakan format Asian Parliamentary Debate dengan Impromptu Motion (waktu Case Building 20 menit).",
      "Wajib mengikuti Technical Meeting dan hadir minimal 30 menit sebelum perlombaan dimulai.",
      "Biaya pendaftaran sebesar Rp250.000,-/tim.",
    ],
    link_gform: "https://forms.gle/iJ5bbGXWKXRwjFf57",
    link_juknis:
      "https://drive.google.com/file/d/13G0MqPzkK8FPp9mP-SGMA_h7Kaqnyxlh/view?usp=drivesdk",
  },
  {
    id: "film-pendek-sma",
    nama: "Film Pendek",
    singkatan: "F2SN Short Movie",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Nasional (Daring)",
    kuota: "Tidak Dibatasi",
    jenis_tim: "Individu / Tim (Maks. 7 Orang)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Kompetisi produksi film pendek (fiksi, dokumenter, atau dokudrama) bertema 'Heritage Steps: Move With Nusantara' yang menilai orisinalitas cerita, kualitas teknis sinematografi, serta poster karya.",
    syarat: [
      "Peserta perorangan atau kelompok maksimal 7 orang; setiap peserta/tim hanya diperkenankan mengirimkan 1 karya film.",
      "Tema: 'Heritage Steps: Move With Nusantara', durasi 5–10 menit (termasuk opening & credit), format MP4 min. 720p (wajib subtitle Indonesia bila berbahasa daerah/asing).",
      "Wajib mencantumkan logo SMAN 10 Fajar Harapan & PASCAL XV, mengunggah poster film, serta melampirkan Surat Pernyataan Orisinalitas bermaterai Rp10.000.",
      "Mengikuti Technical Meeting dan mengumpulkan karya paling lambat 19 Januari 2027.",
      "Biaya pendaftaran sebesar Rp150.000,-/tim.",
    ],
    link_gform: "https://forms.gle/C6oTDF93t7PDgMkF8",
    link_juknis:
      "https://drive.google.com/file/d/1vdAQoUXphuQPXqMu03U0bvyQfkIqcCX4/view?usp=drivesdk",
  },
  {
    id: "ratoh-jaroe-sma",
    nama: "Ratoh Jaroe",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 15 Tim",
    jenis_tim: "Tim (Maks. 16 Orang)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Perlombaan tari tradisional Aceh Ratoh Jaroe beregu satu putaran tingkat SMA/MA/SMK sederajat yang menilai keselarasan wiraga, wirasa, wirama, kekompakan gerak dan syair, serta kerapian kostum.",
    syarat: [
      "Siswa/i SMA/MA/SMK sederajat perwakilan sekolah (melampirkan fotokopi Kartu Pelajar/KTS, kecuali pemusik/syahi).",
      "Maksimal 1 tim per sekolah beranggotakan maksimal 16 orang (termasuk syahi dan pemusik), dengan kuota terbatas 15 tim.",
      "Perlombaan dilaksanakan 1 putaran dengan durasi penampilan 7–13 menit serta kostum rapi sesuai norma Islam.",
      "Perwakilan wajib mengikuti Technical Meeting didampingi guru pendamping dan hadir 30 menit sebelum lomba.",
      "Biaya pendaftaran sebesar Rp200.000,-/tim.",
    ],
    link_gform: "https://forms.gle/wzdN62ZbZc3cdXrUA",
    link_juknis:
      "https://drive.google.com/file/d/1bZBua57-EA8Bq86nFcakLFpCTB1HRsC-/view?usp=drivesdk",
  },
  {
    id: "syarhil-quran-sma",
    nama: "Syarhil Qur’an",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 15 Tim",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Keagamaan",
    deskripsi:
      "Musabaqah penyampaian kandungan ayat suci Al-Qur'an secara beregu (tilawah, sari tilawah, dan pensyarah) dengan penilaian pada tajwid, terjemahan dan materi syarahan, serta penghayatan retorika.",
    syarat: [
      "Siswa/i SMA/MA/SMK sederajat perwakilan sekolah (maksimal 1 tim per sekolah dengan kuota 15 tim tercepat).",
      "Satu tim terdiri atas 3 orang dengan pembagian peran sebagai pensyarah, tilawah, dan sari tilawah.",
      "Wajib mengikuti Technical Meeting dengan menyerahkan teks syarhil sebanyak 3 rangkap.",
      "Durasi penampilan 15–18 menit tanpa membaca naskah serta mengenakan busana yang sopan dan Islami.",
      "Biaya pendaftaran sebesar Rp150.000,-/tim.",
    ],
    link_gform: "https://forms.gle/vi1MarzPBNsEdx2s5",
    link_juknis:
      "https://drive.google.com/file/d/1nY546vV--DoKZ2XvKOBkPqVlPmXn-qd4/view?usp=drivesdk",
  },
  {
    id: "tajhiz-mayit-sma",
    nama: "Tajhiz Mayit",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 15 Tim",
    jenis_tim: "Tim (8 Putra)",
    bidang: "Keagamaan",
    deskripsi:
      "Perlombaan praktik penyelenggaraan jenazah beregu putra tingkat SMA/MA/SMK sederajat yang menilai adab, kelancaran bacaan dan tajwid, kerapian, serta ketepatan prosesi memandikan, mengafankan, hingga menyalatkan.",
    syarat: [
      "Siswa putra SMA/MA/SMK sederajat perwakilan resmi sekolah (maksimal 1 tim per sekolah dengan kuota 15 tim tercepat).",
      "Satu tim terdiri atas 8 orang laki-laki (dengan 1 orang di antaranya berperan sebagai jenazah/mayat).",
      "Mempraktikkan 3 prosesi penyelenggaraan jenazah (memandikan, mengafankan, dan menyalatkan) dalam durasi maksimal 30 menit.",
      "Wajib mengikuti Technical Meeting (membawa fotokopi KTS & Surat Keterangan Aktif) serta hadir maksimal 30 menit sebelum lomba.",
      "Biaya pendaftaran sebesar Rp150.000,-/tim.",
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
    jenis_tim: "Tim (Maks. 13 Orang)",
    bidang: "Seni & Budaya",
    deskripsi:
      "Perlombaan seni gerak dan tabuhan tradisional Aceh Rapa'i Geleng tingkat SMA/MA/SMK sederajat dengan penilaian meliputi kekuatan, wiraga, wirasa, wirama, kekompakan, serta kestabilan penampilan.",
    syarat: [
      "Pelajar SMA/MA/SMK sederajat perwakilan sekolah (melampirkan fotokopi KTS; maksimal 1 tim dan 1 pendamping per sekolah).",
      "Setiap grup beranggotakan maksimal 13 orang (termasuk syahi) dengan kuota terbatas maksimal 12 tim.",
      "Durasi penampilan 12–15 menit (terhitung sejak salam pembuka) dan setiap tim wajib membawa properti rapa'i masing-masing.",
      "Wajib mengikuti Technical Meeting dan hadir di lokasi lomba maksimal 30 menit sebelum acara dimulai.",
      "Biaya pendaftaran sebesar Rp180.000,-/tim.",
    ],
    link_gform: "https://forms.gle/DotuzvJJS3p3MgUf6",
    link_juknis:
      "https://drive.google.com/file/d/11j7wUP9sBpBswwhPGArzUGO_zFEMkuh8/view?usp=drivesdk",
  },
  {
    id: "cerdas-cermat-sma",
    nama: "Cerdas Cermat MIPA-Ing",
    singkatan: "CC MIPAING MIPA-ING Cerdas Cermat",
    tingkat: "SMA/MA/SMK",
    kategori: "SMA/MA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 16 Tim",
    jenis_tim: "Tim (3 Orang)",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi cerdas cermat beregu tingkat SMA/MA/SMK sederajat melalui Babak Pemerataan, Babak Rebutan, dan Babak Final mencakup Matematika, Fisika, Biologi, Kimia, dan Bahasa Inggris.",
    syarat: [
      "Siswa/i SMA/MA/SMK sederajat perwakilan sekolah (dibuktikan dengan Kartu Pelajar atau Surat Keterangan Siswa).",
      "Satu tim terdiri atas 3 orang; setiap sekolah maksimal mengirimkan 2 tim dengan kuota total dibatasi 16 tim.",
      "Materi perlombaan meliputi Matematika, Fisika, Biologi, Kimia, dan Bahasa Inggris (Babak Pemerataan, Rebutan, dan Final).",
      "Wajib mengikuti Technical Meeting, hadir 15 menit sebelum acara, serta dilarang membawa alat hitung maupun alat komunikasi.",
      "Biaya pendaftaran sebesar Rp150.000,-/tim.",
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
    jenis_tim: "Individu Putra (Maks. 2/Sekolah)",
    bidang: "Olahraga & Umum",
    deskripsi:
      "Turnamen olahraga tenis meja nomor tunggal putra antar pelajar SMA/MA/SMK sederajat se-Provinsi Aceh yang mengacu pada peraturan resmi Persatuan Tenis Meja Seluruh Indonesia (PB PTMSI).",
    syarat: [
      "Siswa putra SMA/MA/SMK sederajat se-Provinsi Aceh perwakilan resmi sekolah (maksimal 2 peserta per sekolah).",
      "Menyerahkan fotokopi KTS atau Surat Keterangan Aktif dari sekolah pada saat Technical Meeting.",
      "Mengacu pada peraturan resmi PB PTMSI, mengenakan pakaian olahraga sopan (menutup aurat), bersepatu, dan membawa bet masing-masing.",
      "Wajib hadir dan melakukan registrasi ulang selambat-lambatnya 30 menit sebelum pertandingan dimulai.",
      "Biaya pendaftaran sebesar Rp60.000,-/peserta.",
    ],
    link_gform: "https://forms.gle/gwgxk7ZvLM4V67Ds6",
    link_juknis:
      "https://drive.google.com/file/d/1tysCCcHiWGY55Y7EkjEMB5sKXo9FpWdg/view?usp=drivesdk",
  },

  // Gabungan SMP/MTs & SMA/MA/SMK (3 cabang)
  {
    id: "trivia-quiz-gabungan",
    nama: "Trivia Quiz",
    tingkat: "SMP/MTs & SMA/MA/SMK",
    kategori: "SMP/SMA",
    cakupan: "Se-Provinsi Aceh",
    kuota: "Maks. 100 Peserta",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi kuis pengetahuan umum berbasis perangkat seluler bagi pelajar SMP/MTs dan SMA/MA/SMK sederajat untuk menyelesaikan 100 soal secara cepat dan akurat.",
    syarat: [
      "Siswa/i SMP/MTs & SMA/MA/SMK sederajat (utusan per sekolah tidak dibatasi, kuota total 100 pendaftar tercepat; tersedia on the spot jika kuota tersisa).",
      "Ujian menggunakan smartphone/tablet pribadi (baterai penuh & koneksi internet stabil) berisi 100 soal pengetahuan umum dalam 110 menit (Benar +4, Salah -1, Kosong 0).",
      "Wajib mengenakan seragam sekolah, hadir 30 menit sebelum lomba, dan dilarang membuka tab/aplikasi lain selama pengerjaan.",
      "Biaya pendaftaran sebesar Rp25.000,-/orang.",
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
    kuota: "Maks. 100 Peserta",
    jenis_tim: "Individu",
    bidang: "Sains & Akademik",
    deskripsi:
      "Kompetisi kuis sistem gugur gabungan pelajar SMP/MTs dan SMA/MA/SMK sederajat meliputi Sains dasar, Bahasa Inggris, IPS, dan Pengetahuan Umum hingga menyisakan satu peserta terbaik.",
    syarat: [
      "Siswa/i SMP/MTs & SMA/MA/SMK sederajat dengan kuota maksimal 100 peserta (tersedia pendaftaran on the spot jika kuota masih tersedia).",
      "Materi perlombaan meliputi Sains dasar, Bahasa Inggris, IPS, dan Pengetahuan Umum (10 detik soal non-hitungan, 20 detik soal hitungan).",
      "Setiap peserta wajib membawa perlengkapan tulis berupa spidol dan penghapus (tisu) masing-masing.",
      "Wajib melakukan daftar ulang di lokasi minimal 30 menit sebelum perlombaan dimulai.",
      "Biaya pendaftaran sebesar Rp25.000,-/orang.",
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
      "Kompetisi desain poster digital bertema 'Akar Kuat Warisan Budaya Indonesia' bagi pelajar SMP/MTs dan SMA/MA/SMK sederajat untuk memperebutkan kategori Karya Terbaik dan Juara Favorit.",
    syarat: [
      "Siswa/i aktif SMP/MTs & SMA/MA/SMK sederajat dengan batas pengiriman maksimal 1 karya poster digital orisinal per peserta.",
      "Tema poster: 'Akar Kuat Warisan Budaya Indonesia', ukuran kertas A3 Portrait, format PDF kualitas cetak maksimal 10 MB.",
      "Wajib mencantumkan logo resmi PASCAL XV pada desain poster serta melampirkan Surat Pernyataan Orisinalitas Karya bermaterai Rp10.000.",
      "Karya bebas unsur SARA/pornografi, belum pernah dipublikasikan, dan dikumpulkan paling lambat 19 Januari 2027.",
      "Biaya pendaftaran sebesar Rp50.000,-/orang.",
    ],
    link_gform: "https://forms.gle/8EfYk1HRTBkWQfsRA",
    link_juknis:
      "https://drive.google.com/file/d/1YSCtUAMPwpal3a9GuKN066p46i51nuDq/view?usp=drivesdk",
  },

  // Umum (3 cabang)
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
      "PASCAL Band Competition kategori Umum bagi grup musik berusia maksimal 25 tahun dengan penilaian pada teknik instrumen dan vokal, kreativitas aransemen, serta penguasaan panggung.",
    syarat: [
      "Terbuka untuk kategori Umum berusia maksimal 25 tahun dengan kuota terbatas maksimal 12 tim/grup band.",
      "Membawakan 2 buah lagu (1 lagu bebas dan 1 lagu pilihan panitia) yang sopan serta tidak mengandung unsur SARA.",
      "Durasi penampilan maksimal 15 menit (termasuk 5 menit persiapan alat dan 10 menit penampilan 2 lagu).",
      "Wajib mengikuti Technical Meeting, sesi check sound, dan hadir 30 menit sebelum kompetisi dimulai.",
      "Biaya pendaftaran sebesar Rp250.000,-/tim.",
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
      "Kompetisi penulisan esai kategori Umum (usia 13–23 tahun) bertema 'Jembatan Peradaban: Menjaga Kelestarian Alam dan Warisan Leluhur di Tengah Arus Modernisasi'.",
    syarat: [
      "Terbuka untuk umum berusia 13–23 tahun (maksimal 1 naskah esai orisinal per peserta yang belum pernah dipublikasikan).",
      "Tema: 'Jembatan Peradaban: Menjaga Kelestarian Alam dan Warisan Leluhur di Tengah Arus Modernisasi' sesuai 3 sub-tema pada Juknis.",
      "Ditulis dalam Bahasa Indonesia sesuai EYD di kertas A4 (Times New Roman 12pt, spasi 1,5, margin kiri 3 cm dan atas/kanan/bawah 4/4/3 cm).",
      "Wajib melampirkan Surat Pernyataan Orisinalitas Karya bermaterai Rp10.000 (pengumpulan karya paling lambat 16 Januari 2027).",
      "Biaya pendaftaran sebesar Rp30.000,-/karya.",
    ],
    link_gform: "https://forms.gle/z2pL5bQZDqqxN2LF7",
    link_juknis:
      "https://drive.google.com/file/d/1pVkbbrHlCVAJZq_h1Xw22PCELtiKuQPl/view?usp=drivesdk",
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
      "Kompetisi karya fotografi orisinal kategori Umum (usia 13–23 tahun) bertema 'Jejak Warisan Budaya Merupakan Cerita dan Wajah Nusantara' untuk memperebutkan Foto Terbaik dan Juara Favorit.",
    syarat: [
      "Terbuka untuk umum berusia 13–23 tahun (maksimal 1 karya foto orisinal hasil pemotretan kamera digital atau analog per peserta).",
      "Tema foto: 'Jejak Warisan Budaya Merupakan Cerita dan Wajah Nusantara' dalam format file JPG/JPEG.",
      "Olah digital hanya diperbolehkan sebatas perbaikan kualitas dasar (sharpening, cropping, color balance, kontras/brightness) tanpa mengubah keaslian objek.",
      "Wajib melampirkan Surat Pernyataan Orisinalitas Karya bermaterai Rp10.000 serta dilarang mencantumkan watermark/nama pada foto.",
      "Biaya pendaftaran sebesar Rp50.000,-/orang.",
    ],
    link_gform: "https://forms.gle/ySFyWRprX3by3gNJA",
    link_juknis:
      "https://drive.google.com/file/d/155YqkWMa7YM-pD-JKh8MlVvUiG3z7Vn-/view?usp=drivesdk",
  },
];
