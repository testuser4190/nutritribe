export function LegacySection() {
  return (
    <section className="relative bg-[#111111]">
      {/* Optional subtle texture background */}
      <div className="absolute inset-0">
        <img
          src="/images/legacy-bg.png"
          alt="Makhana legacy"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 md:flex-row md:items-center">
        {/* Left text block */}
        <div className="md:w-2/3">
         <h2 className="font-heading font-extrabold leading-tight
  text-[26px] sm:text-[30px] md:text-[42px] lg:text-[54px]
  md:whitespace-nowrap">
  <span className="text-white">The Legacy of </span>
  <span className="text-gold">Makhana</span>
</h2>


          <div className="mt-8 space-y-4 font-medium leading-relaxed text-white text-[14px] md:text-[18px] lg:text-[20px]">
            <p>
              Known as fox nuts or lotus seeds, makhana has been part of Indian
              food and wellness traditions for centuries.
            </p>
            <p>
              Grown naturally in the ponds of Mithila, it is valued for its
              cultural importance and rich nutrition.
            </p>
            <p>
              Low in calories and gluten‑free, makhana is packed with plant
              protein and essential minerals, making it ideal for heart health,
              weight management, and balanced nutrition.
            </p>
            <p>
              Mithila makhana holds a Geographical Indication tag, preserving
              both its authenticity and the livelihoods of the communities that
              cultivate it.
            </p>
          </div>
        </div>

        {/* Right image card */}
        <div className="md:w-1/3 flex justify-center">
          <div className="relative h-64 w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-[0_20px_45px_rgba(0,0,0,0.6)]">
            <img
              src="/images/legacy-side.png"
              alt="Mithila pond"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
