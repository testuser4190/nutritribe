import React from "react";

export function WhyGiftSection() {
  return (
    <section className="relative min-h-screen text-white overflow-hidden flex items-center">
      <img
        src="/images/why-gift-bg.jpg"
        alt="Nutri Tribe jars background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-6 text-center py-20">
        <h2 className="font-sans font-extrabold leading-tight text-[34px] md:text-[48px] lg:text-[56px]">
          Why Gift <span className="text-[#F3A213]">Nutri Tribe</span> ?
        </h2>

        <div className="mt-12 grid w-full gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="group flex justify-center">
            <div className="w-full max-w-sm rounded-[36px] border border-white/10 bg-black/40 px-6 py-6 text-center transition-all hover:border-[#F3A213] hover:bg-black/60">
              <img
                src="/images/gift-reason-1.png"
                alt="Premium festive packaging"
                className="mx-auto h-[170px] w-[240px] rounded-[28px] object-cover"
              />
              <h3 className="mt-5 font-sans text-[18px] md:text-[20px] font-semibold">
                Premium Festive Packaging
              </h3>
              <p className="mt-3 text-[14px] md:text-[16px] leading-relaxed text-white">
                Crafted to impress elegant gift boxes made for celebrations that
                matter.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group flex justify-center">
            <div className="w-full max-w-sm rounded-[36px] border border-white/10 bg-black/40 px-6 py-6 text-center transition-all hover:border-[#F3A213] hover:bg-black/60">
              <img
                src="/images/gift-reason-2.png"
                alt="Clean & healthy ingredients"
                className="mx-auto h-[170px] w-[240px] rounded-[28px] object-cover"
              />
              <h3 className="mt-5 font-sans text-[18px] md:text-[20px] font-semibold">
                Clean &amp; Healthy Ingredients
              </h3>
              <p className="mt-3 text-[14px] md:text-[16px] leading-relaxed text-white">
                No MSG, high protein, low fat. Gifting that feels as good as it
                tastes.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group flex justify-center">
            <div className="w-full max-w-sm rounded-[36px] border border-white/10 bg-black/40 px-6 py-6 text-center transition-all hover:border-[#F3A213] hover:bg-black/60">
              <img
                src="/images/gift-reason-3.png"
                alt="Curated gourmet flavours"
                className="mx-auto h-[170px] w-[240px] rounded-[28px] object-cover"
              />
              <h3 className="mt-5 font-sans text-[18px] md:text-[20px] font-semibold">
                Curated Gourmet Flavours
              </h3>
              <p className="mt-3 text-[14px] md:text-[16px] leading-relaxed text-white">
                A perfect blend of sweet, spicy and classic flavours everyone
                will love.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}