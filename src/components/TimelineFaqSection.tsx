"use client";

import { useState } from "react";
import {
  ChevronDown,
  Clock,
  ClipboardCheck,
  Mic2,
  Flame,
  Award,
  FileText,
  Calendar,
} from "lucide-react";
import { EVENT_CONFIG, TIMELINE_PASCAL, FAQ_PASCAL } from "@/data/event";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

const STAGE_ICONS = [ClipboardCheck, Mic2, Flame, Award];

export default function TimelineFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Timeline Section */}
      <section id="timeline" className="py-12 sm:py-20">
        <div className="mb-10">
          <NusantaraDivider />
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-emas)] mb-2">
              Jadwal Pelaksanaan
            </p>
            <h2
              className="font-display font-extrabold text-[var(--color-krem)] leading-[1.15] mb-2"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
            >
              Timeline <span className="text-[var(--color-emas)]">PASCAL XV</span>
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Catat empat fase utama pelaksanaan PASCAL XV dari pembukaan
              pendaftaran hingga malam penganugerahan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Timeline Column: vertical spine on left */}
            <div className="lg:col-span-7 space-y-4">
              {TIMELINE_PASCAL.map((item, index) => {
                const Icon = STAGE_ICONS[index % STAGE_ICONS.length];
                const isActive = item.status === "active";
                const isLast = index === TIMELINE_PASCAL.length - 1;

                return (
                  <div key={item.fase} className="relative flex gap-4">
                    {/* Left Vertical Spine */}
                    <div className="flex flex-col items-center shrink-0 pt-2">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                          isActive
                            ? "bg-[var(--color-zamrud)] border-[var(--color-emas)] text-[var(--color-emas)]"
                            : "bg-[var(--surface-card)] border-[var(--border-zamrud)] text-[var(--text-secondary)]"
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className="w-px flex-1 min-h-[24px] mt-2 bg-[var(--border-zamrud)]"
                        />
                      )}
                    </div>

                    {/* Uniform Dark Emerald Card */}
                    <article
                      className={`flex-1 rounded-2xl bg-[var(--surface-card)] border p-5 ${
                        isActive
                          ? "border-[var(--border-emas)]"
                          : "border-[var(--border-zamrud)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--color-krem)]">
                            {item.fase}
                          </span>
                          {isActive && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-jingga)]">
                              <span
                                className="w-2 h-2 rounded-full bg-[var(--color-jingga)]"
                                aria-hidden="true"
                              />
                              Berlangsung
                            </span>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-emas)]">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.tanggal}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[var(--color-krem)] mb-1.5">
                        {item.judul}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.deskripsi}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>

            {/* Info Panel: Stacked below timeline on mobile, Right sidebar on >=1024px */}
            <aside className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-[var(--surface-sogan)] border border-[var(--border-sogan)] p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <Calendar
                    className="w-5 h-5 text-[var(--color-emas)] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-[var(--color-krem)]">
                    Ringkasan Jadwal Penting
                  </h3>
                </div>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                    <dt className="text-[var(--text-secondary)]">Pendaftaran</dt>
                    <dd className="font-bold text-[var(--color-krem)]">
                      {EVENT_CONFIG.jadwal.pendaftaranRentang}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                    <dt className="text-[var(--text-secondary)]">
                      Technical Meeting
                    </dt>
                    <dd className="font-bold text-[var(--color-krem)]">
                      {EVENT_CONFIG.jadwal.technicalMeeting}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                    <dt className="text-[var(--text-secondary)]">
                      Puncak &amp; Final
                    </dt>
                    <dd className="font-bold text-[var(--color-emas)]">
                      {EVENT_CONFIG.jadwal.puncakFinalRentang}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-zamrud)] p-6">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <FileText
                    className="w-5 h-5 text-[var(--color-emas)] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-[var(--color-krem)]">
                    Petunjuk Teknis (Juknis)
                  </h3>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  Pastikan membaca Juknis resmi sebelum mendaftar untuk
                  memastikan kesesuaian format tim, syarat berkas, dan jadwal
                  lomba.
                </p>
                <a
                  href={EVENT_CONFIG.juknisUtamaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full min-h-[44px] px-5 py-2.5 rounded-full border border-[var(--border-emas)] text-[var(--color-krem)] hover:bg-[var(--bg-page)] text-sm font-semibold transition-colors"
                >
                  Unduh Juknis Resmi
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ Section: full width mobile, max ~760px centered desktop */}
      <section id="faq" className="py-12 sm:py-20">
        <div className="mb-10">
          <NusantaraDivider />
        </div>

        <div className="max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center mb-8 sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-emas)] mb-2">
              Pusat Informasi
            </p>
            <h2
              className="font-display font-extrabold text-[var(--color-krem)] leading-[1.15] mb-2"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
            >
              Pertanyaan <span className="text-[var(--color-emas)]">Umum</span>
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Informasi penting seputar pendaftaran, kuota sekolah, dan
              pelaksanaan PASCAL XV.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_PASCAL.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-btn-${idx}`;

              return (
                <div
                  key={idx}
                  className={`rounded-2xl bg-[var(--surface-card)] border overflow-hidden transition-colors ${
                    isOpen
                      ? "border-[var(--border-emas)]"
                      : "border-[var(--border-zamrud)]"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-base text-[var(--color-krem)] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{faq.pertanyaan}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-[var(--color-jingga)]"
                          : "text-[var(--color-emas)]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3"
                    >
                      {faq.jawaban}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
