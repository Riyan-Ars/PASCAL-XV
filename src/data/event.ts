/**
 * Single source of truth untuk seluruh tanggal, jadwal, kontak, dan FAQ PASCAL XV.
 * TODO KONFIRMASI PANITIA:
 * 1. Tanggal Puncak & Final: di hero sebelumnya tertulis "1–5 Feb 2027" dan chip lama "Final 04 FEB",
 *    sedangkan di fase acara tertulis "4–5 Februari 2027". Mohon konfirmasi tanggal pasti.
 * 2. Nomor WhatsApp resmi panitia (untuk tombol kontak cepat di Footer/FAQ).
 * 3. Biaya pendaftaran dan rincian hadiah per cabang / kategori.
 */

export const EVENT_CONFIG = {
  nama: "PASCAL XV",
  kepanjangan: "Parade of Art, Science, and Religion",
  edisi: "Edisi ke-15",
  tahunBerdiri: 2011,
  tema: "Nusantara Vibrant Heritage",
  penyelenggara: "SMAN 10 Fajar Harapan",
  lokasiSingkat: "Banda Aceh, Aceh",
  lokasiLengkap: "SMAN 10 Fajar Harapan, Jl. Fajar Harapan No. 1, Banda Aceh, Aceh",
  mapsUrl: "https://maps.google.com/?q=SMAN+10+Fajar+Harapan+Banda+Aceh",
  email: "panitia@pascalfajarharapan.id",
  instagramHandle: "@pascal.fajarharapan",
  instagramUrl: "https://www.instagram.com/pascal.fajarharapan/",
  whatsappUrl: "", // TODO: isi link wa.me/628... jika nomor panitia sudah tersedia
  whatsappDisplay: "TODO: Nomor WhatsApp Panitia",
  juknisUtamaUrl: "https://drive.google.com/drive/folders/pascal-xv-juknis-2026",
  jadwal: {
    pendaftaranRentang: "1 – 20 Jan 2027",
    technicalMeeting: "25 Jan 2027",
    penyisihanRentang: "1 – 3 Feb 2027",
    // TODO KONFIRMASI: 1–5 Feb 2027 (keseluruhan acara) vs 4–5 Feb 2027 (babak final)
    puncakFinalRentang: "1 – 5 Feb 2027",
    finalTanggal: "4 – 5 Feb 2027",
    openingIso: "2027-02-01T08:00:00+07:00",
    closingIso: "2027-02-05T17:00:00+07:00",
  },
} as const;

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

export const TIMELINE_PASCAL: TimelineItem[] = [
  {
    fase: "Fase 01",
    tanggal: EVENT_CONFIG.jadwal.pendaftaranRentang,
    judul: "Pembukaan Pendaftaran & Unduh Juknis",
    deskripsi:
      "Pendaftaran seluruh cabang lomba dibuka secara daring melalui Google Form resmi PASCAL XV. Peserta wajib membaca petunjuk teknis (Juknis) masing-masing cabang.",
    status: "active",
  },
  {
    fase: "Fase 02",
    tanggal: EVENT_CONFIG.jadwal.technicalMeeting,
    judul: "Technical Meeting (TM)",
    deskripsi:
      "Penjelasan teknis perlombaan, pengundian nomor urut tampil, dan sesi tanya jawab bersama dewan juri serta panitia.",
    status: "upcoming",
  },
  {
    fase: "Fase 03",
    tanggal: EVENT_CONFIG.jadwal.penyisihanRentang,
    judul: "Opening Ceremony & Babak Penyisihan",
    deskripsi:
      "Pembukaan resmi PASCAL XV di SMAN 10 Fajar Harapan Banda Aceh serta pelaksanaan babak penyisihan cabang luring dan penjurian karya daring.",
    status: "upcoming",
  },
  {
    fase: "Fase 04",
    tanggal: EVENT_CONFIG.jadwal.finalTanggal,
    judul: "Babak Final, Closing & Penganugerahan",
    deskripsi:
      "Babak final, penampilan puncak Nusantara Vibrant Heritage, serta penyerahan piala, sertifikat, dan hadiah kepada para juara. (TODO: konfirmasi tanggal final pasti).",
    status: "upcoming",
  },
];

export const FAQ_PASCAL: FaqItem[] = [
  {
    pertanyaan: "Siapa saja yang boleh mendaftar di PASCAL XV?",
    jawaban:
      "Peserta terbuka sesuai jenjang tiap cabang: tingkat SMP/MTs, SMA/MA/SMK sederajat Se-Aceh, serta tingkat Nasional dan Umum (seperti Baca Puisi SMP/MTs, F2SN SMA/MA/SMK, Ranking 1, Fotografi, Esai, dan PASCAL Band Competition maksimal usia 25 tahun).",
  },
  {
    pertanyaan: "Berapa biaya pendaftaran tiap cabang lomba?",
    jawaban:
      "TODO: Rincian biaya pendaftaran per cabang dan paket delegasi sekolah akan dicantumkan setelah penetapan resmi panitia dan tertera pada Juknis.",
  },
  {
    pertanyaan: "Berapa jumlah maksimal perwakilan per sekolah?",
    jawaban:
      "Berbeda per cabang. Olimpiade, C2FH, MHQ 3 Juz, English Speech, Pidato Bahasa Aceh, Storytelling, Spelling Bee, Trivia Quiz, dan Ranking 1 tidak dibatasi. Cabang beregu (PEDC, PIDC, Ratoh Jaroe, Syarhil Quran, Cerdas Cermat, Tajhiz Mayyit) dibatasi 1 grup/tim per sekolah. Vocal Solo dan Tenis Meja Tunggal Putra maksimal 2 peserta per sekolah.",
  },
  {
    pertanyaan: "Mana saja cabang lomba yang dilaksanakan daring dan luring?",
    jawaban:
      "Cabang tingkat Nasional Baca Puisi (SMP/MTs) dan F2SN (SMA/MA/SMK) dilaksanakan secara daring. Cabang Se-Aceh serta Ranking 1, Fotografi, dan Esai mengikuti ketentuan teknis luring/pengumpulan karya pada Juknis (TODO: konfirmasi teknis Fotografi & Esai).",
  },
  {
    pertanyaan: "Apakah semua peserta mendapatkan sertifikat dan bagaimana syarat Golden Ticket?",
    jawaban:
      "TODO: Ketentuan e-sertifikat peserta dan syarat perolehan Golden Ticket PPDB SMAN 10 Fajar Harapan (bebas tes tulis untuk juara cabang tertentu) mengacu pada Juknis resmi PASCAL XV.",
  },
  {
    pertanyaan: "Bagaimana cara menghubungi panitia jika ada kendala pendaftaran?",
    jawaban:
      "Silakan hubungi panitia melalui email panitia@pascalfajarharapan.id atau Instagram @pascal.fajarharapan. (TODO: tambahkan nomor WhatsApp resmi narahubung panitia).",
  },
];
