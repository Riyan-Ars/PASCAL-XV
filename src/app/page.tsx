"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import SplashScreen from "@/components/layout/SplashScreen";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import LombaSection from "@/components/sections/LombaSection";
import TimelineSection from "@/components/sections/TimelineSection";
import DokumenSection from "@/components/sections/DokumenSection";
import FaqSection from "@/components/sections/FaqSection";
import CommunitySection from "@/components/sections/CommunitySection";
import BackgroundAudio from "@/components/ui/BackgroundAudio";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <BackgroundAudio active={!isLoading} />

      <AnimatePresence>
        {isLoading && <SplashScreen onFinished={() => setIsLoading(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="main-page"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            className="bg-pascal-heritage min-h-screen flex flex-col"
          >
            <Navbar />
            <main className="flex-1">
              <HeroSection />
              <LombaSection />
              <TimelineSection />
              <DokumenSection />
              <FaqSection />
              <CommunitySection />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
