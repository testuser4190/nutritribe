export function OriginSection() {
  return (
    <section className="relative bg-black overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/origin.mp4" // your file path
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/85" />

      {/* Content */}
      <div className="relative mx-auto max-w-5xl px-6 py-20">
        {/* Heading */}
        <h2 className="font-heading font-extrabold leading-tight text-[32px] md:text-[56px] lg:text-[80px]">
          <span className="text-white">Our </span>
          <span className="text-gold">Origin</span>
        </h2>

        {/* Paragraph block */}
        <div className="mt-6 max-w-4xl space-y-3 font-medium leading-relaxed text-white text-[14px] md:text-[18px] lg:text-[22px]">
          <p>
            Nutri Tribe began in the heart of Mithila, the land where Makhana
            has been grown for centuries.
          </p>
          <p>
            This superfood owes its legacy to the Mallah community, the
            traditional custodians of makhana farming. Their knowledge, passed
            through generations, shapes every step—from harvesting seeds in calm
            ponds to the delicate roasting process.
          </p>
          <p>
            Despite Bihar contributing nearly 90% of the world&apos;s makhana,
            the hardworking farmers behind this craft often remained unseen.
          </p>
          <p>
            Nutri Tribe was founded to change that. By partnering directly with
            local communities, practicing fair trade, and maintaining a 100%
            natural pond‑to‑plate approach, every pack carries purity,
            tradition, and respect for the people who make it possible.
          </p>
        </div>
      </div>
    </section>
  );
}
