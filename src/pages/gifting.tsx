import React from "react";
import Head from "next/head";

// --- IMPORTS FROM YOUR CURRENT PROGRAM ---
import Header from "../components/Header";
import Footer from "../components/Footer";

// --- IMPORTS FROM TEAMMATE'S LAYOUT ---
import { GiftsHero } from "../components/GiftsHero";
import { WhyGiftSection } from "../components/WhyGiftSection";
import { FindPerfectGift } from "../components/FindPerfectGift";
import { BestsellingSection } from "../components/BestsellingSection";
import { BuildYourBoxSection } from "../components/BuildYourBoxSection";

export default function Gifting() {
  return (
    <>
      <Head>
        <title>Gifting | Nutri Tribe</title>
      </Head>

      <div className="min-h-screen bg-black font-sans text-white">
        {/* Using isHomePage={true} here because your teammate's hero design 
          assumes the header is transparent/overlaying the hero image.
        */}
        <Header isHomePage={true} />

        <main>
          <GiftsHero />
          <WhyGiftSection />
          <FindPerfectGift />
          <BestsellingSection />
          <BuildYourBoxSection />
        </main>

        
      </div>
    </>
  );
}