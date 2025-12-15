import React from 'react';

// REMOVE Header and Footer imports (handled globally by _app.tsx)
// import Header from "../components/Header";
// import Footer from "../components/Footer";

// Keep the section imports
import { HeroAbout } from "../components/HeroAbout";
import { QuoteStrip } from "../components/QuoteStrip";
import { OriginSection } from "../components/OriginSection";
import { LegacySection } from "../components/LegacySection";
import { PanIndiaSection } from "../components/PanIndiaSection";

export default function StoryPage() {
  return (
    <main className="bg-black text-white">
      {/* Header is injected automatically by _app.tsx, so we remove it here */}
      
      <HeroAbout />
      <QuoteStrip />
      <OriginSection />
      <LegacySection />
      <PanIndiaSection />
      
      {/* Footer is injected automatically by _app.tsx, so we remove it here */}
    </main>
  );
}