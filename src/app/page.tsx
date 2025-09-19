// src/app/page.tsx

import CTASection from "@/components/homepage/CTASection";
import HeroSection from "@/components/homepage/HeroSection";
import ProgramsSection from "@/components/homepage/ProgramSection";
import WelcomeSection from "@/components/homepage/WelcomeSection"; // 1. Import komponen baru

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WelcomeSection /> {/* 2. Tambahkan di sini */}
      <ProgramsSection />
      <CTASection />
      {/* Nanti kita bisa tambahkan section lain di bawah ini */}
    </main>
  );
}