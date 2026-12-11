import {
  MapPin,
  Mail,
  AtSign,
  MessageCircle,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";
import { KOMUNITAS_PASCAL } from "@/data/event";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

export default function Footer() {
  return (
    <>
      {/* Community CTA Section — positioned right above Footer */}
      <section id="komunitas" className="relative z-10 pt-8 pb-16 sm:pt-12 sm:pb-20">
        <div className="mb-10">
          <NusantaraDivider />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#E9B83F]/30 bg-gradient-to-br from-[#123522] via-[#0E2619] to-[#2B110E] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            {/* Subtle Batik Micro Weave */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-batik-micro opacity-35"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
              {/* Copy */}
              <div className="max-w-2xl text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/25 border border-[#E9B83F]/35 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.18em] mb-3.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                  WhatsApp Community &amp; Saluran Resmi
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight mb-3">
                  {KOMUNITAS_PASCAL.judul}
                </h2>
                <p className="text-sm sm:text-base text-[#F0DFC0]/80 leading-relaxed">
                  {KOMUNITAS_PASCAL.subjudul}
                </p>
              </div>

              {/* Action Buttons: Hijau Zamrud & Merah Saga */}
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center justify-center gap-3 shrink-0">
                <a
                  href={KOMUNITAS_PASCAL.grup_whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3.5 rounded-2xl bg-[#28734B] hover:bg-[#318A5B] text-white border border-[#E9B83F]/30 font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5 text-[#FFF3A8] shrink-0" />
                  <span>Gabung Grup Komunitas</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                {KOMUNITAS_PASCAL.saluran_info_url && (
                  <a
                    href={KOMUNITAS_PASCAL.saluran_info_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3.5 rounded-2xl bg-[#C9362B] hover:bg-[#D93F33] text-white border border-[#E9B83F]/25 font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-all hover:-translate-y-0.5"
                  >
                    <Megaphone className="w-4 h-4 text-[#FFF3A8] shrink-0" />
                    <span>Saluran Informasi</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="relative z-10 bg-[#08160F]/95 text-[#F0DFC0] pt-14 pb-28 md:pb-10 mt-auto border-t border-[#E9B83F]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-[#E9B83F]/10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#123121]/80 border border-[#E9B83F]/25 p-1 overflow-hidden shrink-0">
                  <img
                    src="/images/logo-pascal-xv-final.png?v=2"
                    alt="Logo PASCAL XV"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-cinzel text-lg font-black tracking-wider bg-gradient-to-b from-[#FFF3A8] via-[#E9B83F] to-[#9A6B16] bg-clip-text text-transparent">
                    PASCAL XV
                  </h3>
                  <p className="text-[11px] text-[#E9B83F]/85 font-semibold">
                    Nusantara Vibrant Heritage
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#F0DFC0]/70 leading-relaxed max-w-sm">
                Ajang perlombaan pelajar tingkat SMP/MTs, SMA/MA/SMK, dan
                kategori Umum se-Provinsi Aceh &amp; Nasional yang diselenggarakan
                oleh SMAN 10 Fajar Harapan Banda Aceh.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-[0.18em] text-[#E9B83F] mb-4">
                Navigasi Cepat
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F0DFC0]/75">
                <li>
                  <a
                    href="#beranda"
                    className="hover:text-white transition-colors"
                  >
                    Beranda
                  </a>
                </li>
                <li>
                  <a
                    href="#cabang-lomba"
                    className="hover:text-white transition-colors"
                  >
                    Daftar Cabang Lomba
                  </a>
                </li>
                <li>
                  <a
                    href="#timeline"
                    className="hover:text-white transition-colors"
                  >
                    Timeline Kegiatan
                  </a>
                </li>
                <li>
                  <a
                    href="#dokumen"
                    className="hover:text-white transition-colors"
                  >
                    Unduh Dokumen Resmi
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Pertanyaan Umum
                  </a>
                </li>
                <li>
                  <a
                    href="#komunitas"
                    className="hover:text-white transition-colors"
                  >
                    Komunitas Peserta
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-[0.18em] text-[#E9B83F] mb-4">
                Lokasi &amp; Kontak
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-[#F0DFC0]/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9362B] shrink-0 mt-0.5" />
                  <span>
                    SMAN 10 Fajar Harapan, Jl. Fajar Harapan No. 1, Banda Aceh,
                    Aceh
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E9B83F] shrink-0" />
                  <span>panitia@pascalfajarharapan.id</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <AtSign className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>@pascal.fajarharapan</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F0DFC0]/55">
            <p>© {new Date().getFullYear()} PASCAL XV — SMAN 10 Fajar Harapan.</p>
            <p>Nusantara Vibrant Heritage · Banda Aceh</p>
          </div>
        </div>
      </footer>
    </>
  );
}
