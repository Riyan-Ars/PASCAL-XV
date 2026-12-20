import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#08160F]/95 text-[#F0DFC0] pt-14 pb-28 md:pb-10 mt-auto border-t border-[#E9B83F]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E9B83F]/10">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[#123121]/80 border border-[#E9B83F]/25 p-1 overflow-hidden shrink-0">
                <img
                  src="/images/logo-pascal-xv.png"
                  alt="Logo PASCAL XV"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="mb-0.5">
                  <span className="sr-only">PASCAL XV</span>
                  <img
                    src="/images/wordmark-pascal-xv.png"
                    alt="PASCAL XV"
                    width={1002}
                    height={186}
                    className="h-[22px] w-auto object-contain"
                  />
                </h3>
                <p className="text-[11px] text-[#E9B83F]/85 font-semibold">
                  Wonderful Indonesia - Cultural
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#F0DFC0]/70 leading-relaxed max-w-sm">
              Ajang perlombaan pelajar tingkat SMP/MTs, SMA/MA/SMK, dan kategori
              Umum se-Provinsi Aceh &amp; Nasional yang diselenggarakan oleh
              SMAN 10 Fajar Harapan Banda Aceh.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-bold text-xs uppercase tracking-[0.18em] text-[#E9B83F] mb-4">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F0DFC0]/75">
              <li>
                <a href="#beranda" className="hover:text-white transition-colors">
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
                <a href="#timeline" className="hover:text-white transition-colors">
                  Timeline Kegiatan
                </a>
              </li>
              <li>
                <a href="#dokumen" className="hover:text-white transition-colors">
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

          <div className="md:col-span-5">
            <h4 className="font-bold text-xs uppercase tracking-[0.18em] text-[#E9B83F] mb-4">
              Lokasi &amp; Kontak
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-[#F0DFC0]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9362B] shrink-0 mt-0.5" />
                <span>
                  Jl. Fajar Harapan No.1, Ateuk Jawo, Kec. Baiturrahman, Kota
                  Banda Aceh, Aceh 23245
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 w-full">
                  <a
                    href="https://wa.me/6281397050460"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    0813-9705-0460 (Kiki)
                  </a>
                  <a
                    href="https://wa.me/6282160646563"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    0821-6064-6563 (Intan)
                  </a>
                  <a
                    href="https://wa.me/6282258347509"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    0822-5834-7509 (Medina)
                  </a>
                  <a
                    href="https://wa.me/6281362330506"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    0813-6233-0506 (Mysha)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E9B83F] shrink-0" />
                <a
                  href="mailto:info.pascalfh@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  info.pascalfh@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-[#E1306C] shrink-0"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <a
                  href="https://www.instagram.com/pascalfh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @pascalfh
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F0DFC0]/55">
          <p>© 2027 PASCAL XV — SMAN 10 Fajar Harapan.</p>
          <p>Wonderful Indonesia - Cultural · Banda Aceh</p>
        </div>
      </div>
    </footer>
  );
}
