"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LombaSection from "@/components/LombaSection";
import TimelineFaqSection from "@/components/TimelineFaqSection";
import Footer from "@/components/Footer";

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
      <AnimatePresence>
        {isLoading && (
          <SplashScreen onFinished={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="main-page"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            className="min-h-screen flex flex-col bg-neo-nusantara bg-batik-kawung"
          >
            <Navbar />
            <main className="flex-1">
              <HeroSection />
              <LombaSection />
              <TimelineFaqSection />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
