import React from "react";

export function BestsellingSection() {
  return (
    <section className="relative min-h-screen text-white overflow-hidden flex items-center">
      <img
        src="/images/bestselling-bg.png"
        alt="Nutri Tribe bestselling gift boxes background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 text-center py-20">
        <h2 className="font-sans font-extrabold text-[30px] md:text-[44px] lg:text-[52px]">
          Our <span className="text-[#F3A213]">Bestselling</span> Gift Boxes
        </h2>

        <div className="mt-12 flex flex-col items-center gap-10 md:flex-row md:justify-center md:gap-20">
          {/* Left box */}
          <div className="text-center group">
            <div className="overflow-hidden rounded-[40px] bg-black/35 shadow-[0_20px_45px_rgba(0,0,0,0.9)] transition-transform group-hover:scale-105">
              <img
                src="/images/gift-box-1.png"
                alt="Grand Festive Snack Box"
                className="h-[240px] w-[300px] md:h-[280px] md:w-[340px] object-cover"
              />
            </div>
            <p className="mt-4 text-[16px] md:text-[18px] font-semibold text-[#F3A213]">
              Grand Festive Snack Box
            </p>
          </div>

          {/* Right box */}
          <div className="text-center group">
            <div className="overflow-hidden rounded-[40px] bg-black/35 shadow-[0_20px_45px_rgba(0,0,0,0.9)] transition-transform group-hover:scale-105">
              <img
                src="/images/gift-box-2.png"
                alt="Gourmet Makhana Gift Basket"
                className="h-[240px] w-[300px] md:h-[280px] md:w-[340px] object-cover"
              />
            </div>
            <p className="mt-4 text-[16px] md:text-[18px] font-semibold text-[#F3A213]">
              Gourmet Makhana Gift Basket
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}