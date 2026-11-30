import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import LombaSection from "@/components/LombaSection";
import TimelineFaqSection from "@/components/TimelineFaqSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-page)]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <LombaSection />
        <TimelineFaqSection />
      </main>
      <Footer />
    </div>
  );
}
