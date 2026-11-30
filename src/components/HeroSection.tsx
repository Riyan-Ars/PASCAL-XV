import { ArrowRight, Download } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";
import { DAFTAR_LOMBA } from "@/data/lomba";
import { AcehMandalaCorner, NusantaraMandala } from "@/components/NusantaraOrnaments";

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative bg-batik-kawung pt-8 pb-14 sm:pt-12 sm:pb-20 lg:py-20 overflow-hidden"
    >
      {/* Subtle Aceh corner ornaments */}
      <AcehMandalaCorner className="hidden sm:block absolute -top-14 -left-14 w-48 h-48" />
      <AcehMandalaCorner className="hidden sm:block absolute -top-14 -right-14 w-48 h-48" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Column — First on Mobile and Left on Desktop */}
          <div className="lg:col-span-7 text-left">
            {/* Edition Label */}
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-card)] border border-[var(--border-zamrud)] text-xs font-semibold text-[var(--text-secondary)] mb-4">
              <span
                className="w-2 h-2 rounded-full bg-[var(--color-jingga)]"
                aria-hidden="true"
              />
              <span>
                {EVENT_CONFIG.edisi} · Sejak {EVENT_CONFIG.tahunBerdiri} ·{" "}
                {EVENT_CONFIG.tema}
              </span>
            </p>

            {/* Fluid Hero Heading */}
            <h1
              className="font-display font-extrabold text-[var(--color-krem)] leading-[1.05] mb-3"
              style={{ fontSize: "clamp(2.75rem, 9vw, 5.25rem)" }}
            >
              PASCAL <span className="text-[var(--color-emas)]">XV</span>
            </h1>

            {/* Subtitle */}
            <p className="font-display text-base sm:text-xl font-bold text-[var(--color-krem)] mb-3">
              {EVENT_CONFIG.penyelenggara} • Aceh &amp; Nasional
            </p>

            {/* Tagline Indonesia lugas + Golden Ticket sentence */}
            <div className="max-w-[65ch] space-y-2 text-[var(--text-secondary)] text-base leading-relaxed mb-6">
              <p>
                Kompetisi sains, seni, bahasa, dan keagamaan untuk pelajar
                SMP/MTs dan SMA/MA/SMK se-Aceh dan nasional.
              </p>
              <p className="text-sm sm:text-base text-[var(--color-krem)]">
                Juara cabang tertentu berkesempatan meraih Golden Ticket masuk{" "}
                {EVENT_CONFIG.penyelenggara}.
              </p>
            </div>

            {/* Two Date Cards: stacked below 640px, 2 columns >= 640px, thin separator */}
            <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-zamrud)] grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] max-w-xl mb-6">
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Pendaftaran Dibuka
                </p>
                <p className="font-display text-base sm:text-lg font-bold text-[var(--color-krem)] mt-1">
                  {EVENT_CONFIG.jadwal.pendaftaranRentang}
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-emas)]">
                  Puncak &amp; Final
                </p>
                <p className="font-display text-base sm:text-lg font-bold text-[var(--color-krem)] mt-1">
                  {EVENT_CONFIG.jadwal.puncakFinalRentang}
                </p>
              </div>
            </div>

            {/* CTA Buttons: full width stacked on mobile, inline on >=640px */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4 max-w-xl">
              <a
                href="#cabang-lomba"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[var(--color-saga)] hover:bg-[var(--color-saga-hover)] text-[var(--text-on-saga)] font-bold text-base transition-colors"
              >
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={EVENT_CONFIG.juknisUtamaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full border border-[var(--border-emas)] text-[var(--color-krem)] hover:bg-[var(--surface-card)] font-semibold text-base transition-colors"
              >
                <Download
                  className="w-4 h-4 text-[var(--color-emas)] shrink-0"
                  aria-hidden="true"
                />
                <span>Unduh Juknis</span>
              </a>
            </div>

            {/* Simple text stat below CTA */}
            <p className="text-sm font-medium text-[var(--text-muted)]">
              <span className="text-[var(--color-emas)] font-bold">
                {DAFTAR_LOMBA.length} cabang
              </span>{" "}
              · 5 bidang · Se-Aceh &amp; Nasional
            </p>
          </div>

          {/* Hero Illustration Column — Controlled size on Mobile, Right on Desktop */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[68vw] max-w-[260px] sm:max-w-[320px] lg:max-w-[380px] aspect-square flex items-center justify-center">
              <NusantaraMandala />
              <img
                src="/images/logo-pascal-xv-2.png"
                alt="Ilustrasi Resmi PASCAL XV Nusantara Vibrant Heritage"
                width={380}
                height={380}
                fetchPriority="high"
                className="relative z-10 w-[82%] h-[82%] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
