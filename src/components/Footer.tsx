import { MapPin, Mail, AtSign, MessageCircle } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";

export default function Footer() {
  return (
    <footer
      id="kontak"
      className="bg-[var(--surface-footer)] bg-batik-kawung text-[var(--color-krem)] pt-12 pb-10 mt-auto border-t border-[var(--border-sogan)]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-[var(--border-subtle)]">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/images/logo-pascal-xv-2.png"
                alt="Logo PASCAL XV"
                width={40}
                height={40}
                loading="lazy"
                className="w-10 h-10 object-contain shrink-0"
              />
              <div>
                <h3 className="font-display text-lg font-extrabold text-[var(--color-krem)]">
                  PASCAL <span className="text-[var(--color-emas)]">XV</span>
                </h3>
                <p className="text-xs font-semibold text-[var(--color-jingga)]">
                  {EVENT_CONFIG.tema}
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              Kompetisi pelajar SMP/MTs, SMA/MA/SMK, dan Umum se-Aceh &amp;
              Nasional yang diselenggarakan oleh {EVENT_CONFIG.penyelenggara},
              Banda Aceh sejak {EVENT_CONFIG.tahunBerdiri}.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[var(--color-emas)] mb-4">
              Navigasi Cepat
            </h4>
            <ul className="space-y-1 text-sm text-[var(--text-secondary)]">
              <li>
                <a
                  href="#beranda"
                  className="inline-flex items-center min-h-[44px] hover:text-[var(--color-krem)] transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#tentang"
                  className="inline-flex items-center min-h-[44px] hover:text-[var(--color-krem)] transition-colors"
                >
                  Tentang PASCAL XV
                </a>
              </li>
              <li>
                <a
                  href="#cabang-lomba"
                  className="inline-flex items-center min-h-[44px] hover:text-[var(--color-krem)] transition-colors"
                >
                  Daftar Cabang Lomba
                </a>
              </li>
              <li>
                <a
                  href="#timeline"
                  className="inline-flex items-center min-h-[44px] hover:text-[var(--color-krem)] transition-colors"
                >
                  Timeline Kegiatan
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-flex items-center min-h-[44px] hover:text-[var(--color-krem)] transition-colors"
                >
                  Pertanyaan Umum
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Location & Tappable Contact */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-[var(--color-emas)] mb-4">
              Lokasi &amp; Kontak
            </h4>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <a
                  href={EVENT_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 min-h-[44px] py-1.5 hover:text-[var(--color-krem)] transition-colors"
                >
                  <MapPin
                    className="w-4 h-4 text-[var(--color-emas)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{EVENT_CONFIG.lokasiLengkap}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EVENT_CONFIG.email}`}
                  className="flex items-center gap-2.5 min-h-[44px] hover:text-[var(--color-krem)] transition-colors"
                >
                  <Mail
                    className="w-4 h-4 text-[var(--color-jingga)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{EVENT_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={EVENT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 min-h-[44px] hover:text-[var(--color-krem)] transition-colors"
                >
                  <AtSign
                    className="w-4 h-4 text-[var(--color-emas)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{EVENT_CONFIG.instagramHandle}</span>
                </a>
              </li>
              <li className="pt-1">
                {EVENT_CONFIG.whatsappUrl ? (
                  <a
                    href={EVENT_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[var(--color-zamrud)] hover:bg-[#21603f] text-[var(--color-krem)] text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Panitia</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{EVENT_CONFIG.whatsappDisplay}</span>
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} {EVENT_CONFIG.nama} —{" "}
            {EVENT_CONFIG.penyelenggara}, Banda Aceh.
          </p>
          <p>Dibuat oleh Rynars</p>
        </div>
      </div>
    </footer>
  );
}
