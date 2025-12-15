import React from "react";

export function GiftsHero() {
  return (
    // Added pt-20 to account for the fixed header height
    <section className="relative min-h-screen overflow-hidden text-white">
      <img
        src="/images/gifts-hero.jpg"
        alt="Nutri Tribe gift boxes"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative mx-auto flex h-screen max-w-5xl flex-col items-center justify-center px-4 text-center pt-20">
        <h1 className="font-sans font-extrabold leading-tight text-[32px] md:text-[52px] lg:text-[64px]">
          <span className="text-[#F3A213]">Celebrate</span>{" "}
          <span className="text-white">With Gifts That Stand Out</span>
        </h1>

        <p className="mt-4 max-w-3xl text-[14px] md:text-[18px] lg:text-[20px] font-medium leading-relaxed">
          Healthy, Delicious &amp; Memorable Gifts for Every Occasion.
        </p>

        <button className="mt-8 rounded-full bg-[#F3A213] px-10 py-3 text-[14px] md:text-[16px] font-semibold uppercase tracking-[0.2em] text-black shadow-lg hover:bg-[#ffbe3a] transition-colors">
          Shop Gifts
        </button>
      </div>
    </section>
  );
}