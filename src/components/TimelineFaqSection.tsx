"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Clock,
  ClipboardCheck,
  Mic2,
  Flame,
  Award,
  Sparkles,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { TIMELINE_PASCAL, FAQ_PASCAL } from "@/data/event";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

const STAGE_ICONS = [ClipboardCheck, Mic2, Flame, Award];
const STAGE_PROGRESS = [65, 35, 15, 5];

export default function TimelineFaqSection() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Timeline Section (Inspired by Screen 2 Vertical Glowing Stages) */}
      <section id="timeline" className="py-14 sm:py-24">
        <div className="mb-10">
          <NusantaraDivider />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              Jadwal Pelaksanaan
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
              Timeline PASCAL XV
            </h2>
            <p className="text-sm sm:text-base text-[#F0DFC0]/70">
              Ikuti setiap tahapan mulai dari pendaftaran daring hingga malam
              penganugerahan juara.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left / Main: Vertical Glowing Node Spine & Stage Cards */}
            <div className="lg:col-span-7 relative">
              <div className="space-y-4">
                {TIMELINE_PASCAL.map((item, index) => {
                  const Icon = STAGE_ICONS[index % STAGE_ICONS.length];
                  const isActive = activeStage === index;
                  const isPastOrActive = index <= activeStage;
                  const isLast = index === TIMELINE_PASCAL.length - 1;

                  return (
                    <div key={item.fase} className="relative flex gap-3.5 sm:gap-5">
                      {/* Left Spine & Node */}
                      <div className="relative flex flex-col items-center shrink-0 pt-3">
                        <button
                          type="button"
                          onClick={() => setActiveStage(index)}
                          aria-label={`Pilih ${item.fase}`}
                          className={`relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                            isActive
                              ? "bg-gradient-to-b from-[#28734B] to-[#163D29] border-[#E9B83F] text-[#E9B83F] shadow-[0_0_22px_rgba(233,184,63,0.45)] scale-105"
                              : isPastOrActive
                              ? "bg-[#163D29]/80 border-[#28734B] text-[#F0DFC0]"
                              : "bg-[#211209] border-white/15 text-[#F0DFC0]/55"
                          }`}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>

                        {!isLast && (
                          <div
                            aria-hidden="true"
                            className={`w-[2px] flex-1 min-h-[28px] mt-2 rounded-full transition-colors duration-300 ${
                              index < activeStage
                                ? "bg-gradient-to-b from-[#28734B] to-[#E9B83F]"
                                : isActive
                                ? "bg-gradient-to-b from-[#E9B83F] via-[#28734B]/60 to-white/10"
                                : "bg-white/10"
                            }`}
                          />
                        )}
                      </div>

                      {/* Right Stage Card */}
                      <motion.div
                        layout
                        onClick={() => setActiveStage(index)}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.35, delay: index * 0.07 }}
                        className={`flex-1 rounded-3xl p-4 sm:p-6 border cursor-pointer transition-all duration-300 ${
                          isActive
                            ? "bento-active-emerald border-[#E9B83F]/45"
                            : "bento-surface border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                item.status === "active"
                                  ? "bg-[#C9362B] text-white"
                                  : isActive
                                  ? "bg-[#E9B83F]/20 text-[#E9B83F]"
                                  : "bg-white/10 text-[#F0DFC0]/70"
                              }`}
                            >
                              {item.fase}
                            </span>
                            {item.status === "active" && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#E9B83F]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#E9B83F] animate-pulse" />
                                Berlangsung
                              </span>
                            )}
                          </div>

                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 border border-white/10 text-[11px] font-semibold text-[#F0DFC0]/90">
                            <Clock className="w-3 h-3 text-[#E9B83F]" />
                            {item.tanggal}
                          </span>
                        </div>

                        <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F0DFC0] mb-1.5">
                          {item.judul}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#F0DFC0]/75 leading-relaxed">
                          {item.deskripsi}
                        </p>

                        {/* Highlight Progress Bar inside Active Card (Screen 2 signature element) */}
                        {isActive && (
                          <div className="mt-4 pt-1">
                            <div className="w-full h-2.5 rounded-full bg-black/40 border border-white/10 overflow-hidden p-0.5">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                  width: `${STAGE_PROGRESS[index % STAGE_PROGRESS.length]}%`,
                                }}
                                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                                className="h-full rounded-full bg-gradient-to-r from-[#28734B] via-[#E9B83F] to-[#EB7628]"
                              />
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Heritage & Golden Ticket Bento Spotlight (Superior Desktop & Mobile Info) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45 }}
                className="bento-surface rounded-3xl p-6 border border-[#E9B83F]/25 sm:col-span-2 lg:col-span-1"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#163D29] border border-[#28734B] flex items-center justify-center text-[#E9B83F]">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E9B83F]">
                      Tentang PASCAL XV
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#F0DFC0]">
                      Parade of Art, Science &amp; Religion
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#F0DFC0]/75 leading-relaxed">
                  Diselenggarakan setiap tahun oleh SMAN 10 Fajar Harapan Banda
                  Aceh sejak 2011. Edisi ke-15 mengangkat tema{" "}
                  <span className="text-[#E9B83F] font-semibold">
                    Nusantara Vibrant Heritage
                  </span>{" "}
                  untuk memadukan kecerdasan akademik, kreativitas seni budaya,
                  dan nilai keagamaan.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="relative overflow-hidden rounded-3xl p-6 bg-[#4A1F1A]/90 border border-[#EB7628]/35 shadow-lg"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-30" />
                <div className="relative flex items-center gap-2.5 mb-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#E9B83F]" />
                  <h4 className="font-display text-base font-extrabold text-white">
                    Golden Ticket PPDB
                  </h4>
                </div>
                <p className="relative text-xs sm:text-sm text-[#F0DFC0]/80 leading-relaxed">
                  Para juara cabang tertentu berkesempatan meraih jalur bebas tes
                  tulis masuk SMA Negeri 10 Fajar Harapan sesuai ketentuan panitia.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="relative overflow-hidden rounded-3xl p-6 bg-[#163D29]/90 border border-[#28734B]/70 shadow-lg"
              >
                <div className="pointer-events-none absolute inset-0 bg-batik-micro opacity-30" />
                <div className="relative flex items-center gap-2.5 mb-2.5">
                  <Sparkles className="w-5 h-5 text-[#E9B83F]" />
                  <h4 className="font-display text-base font-extrabold text-white">
                    29 Cabang Terkurasi
                  </h4>
                </div>
                <p className="relative text-xs sm:text-sm text-[#F0DFC0]/80 leading-relaxed">
                  Tersedia kategori SMP/MTs, SMA/MA/SMK, hingga Umum tingkat Aceh
                  dan Nasional (daring &amp; luring).
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-14 sm:py-24">
        <div className="mb-10">
          <NusantaraDivider />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              Pusat Informasi
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
              Pertanyaan Umum
            </h2>
            <p className="text-sm sm:text-base text-[#F0DFC0]/70">
              Jawaban cepat seputar pendaftaran, ketentuan peserta, dan
              pelaksanaan PASCAL XV.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_PASCAL.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border overflow-hidden transition-colors ${
                    isOpen
                      ? "bento-active-emerald border-[#E9B83F]/35"
                      : "bento-surface border-white/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#F0DFC0] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{faq.pertanyaan}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#C9362B]" : "text-[#E9B83F]"
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-xs sm:text-sm text-[#F0DFC0]/80 leading-relaxed border-t border-white/10 pt-3">
                          {faq.jawaban}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
