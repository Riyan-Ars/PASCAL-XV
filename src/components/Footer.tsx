import { MapPin, Mail, AtSign } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#110F0E] text-[#F0DFC0] pt-14 pb-28 md:pb-10 mt-auto border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 p-1 overflow-hidden">
                <img
                  src="/images/logo-pascal-xv-2.png"
                  alt="Logo PASCAL XV"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold tracking-tight text-[#F0DFC0]">
                  PASCAL <span className="text-[#E9B83F]">XV</span>
                </h3>
                <p className="text-[11px] text-[#EB7628] font-semibold">
                  Nusantara Vibrant Heritage
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#F0DFC0]/65 leading-relaxed max-w-sm">
              Ajang perlombaan pelajar tingkat SMP/MTs, SMA/MA/SMK se-Provinsi
              Aceh &amp; Nasional yang diselenggarakan oleh SMAN 10 Fajar
              Harapan Banda Aceh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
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
                <a href="#faq" className="hover:text-white transition-colors">
                  Pertanyaan Umum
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
                <Mail className="w-4 h-4 text-[#EB7628] shrink-0" />
                <span>panitia@pascalfajarharapan.id</span>
              </li>
              <li className="flex items-center gap-2.5">
                <AtSign className="w-4 h-4 text-[#28734B] shrink-0" />
                <span>@pascal.fajarharapan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F0DFC0]/50">
          <p>© {new Date().getFullYear()} PASCAL XV — SMAN 10 Fajar Harapan.</p>
          <p>Nusantara Vibrant Heritage · Banda Aceh</p>
        </div>
      </div>
    </footer>
  );
}
