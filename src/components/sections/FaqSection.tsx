"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_PASCAL } from "@/data/event";
import { NusantaraDivider } from "@/components/ui/NusantaraOrnaments";

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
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
              <motion.div
                key={idx}
                layout
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl bg-[#0B1F15]/90 backdrop-blur-xl border overflow-hidden transition-all duration-300 ease-out ${
                  isOpen
                    ? "border-[#E9B83F]/60 shadow-[0_14px_36px_rgba(201,54,43,0.32)] scale-[1.01]"
                    : "border-[#E9B83F]/15 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:border-[#E9B83F]/35"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#C9362B] via-[#DC5729] to-[#EB7628] transition-opacity duration-300 ease-out ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className={`relative z-10 w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base transition-colors duration-300 cursor-pointer ${
                    isOpen ? "text-white" : "text-[#F0DFC0] hover:text-white"
                  }`}
                >
                  <span>{faq.pertanyaan}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "rotate-180 text-white scale-110"
                        : "text-[#E9B83F]"
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative z-10 overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-xs sm:text-sm text-white/95 leading-relaxed border-t border-white/20 pt-3">
                        {faq.jawaban}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
