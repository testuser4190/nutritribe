export function HeroAbout() {
  return (
    <section className="relative min-h-screen bg-black pt-32 text-white overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/hero.mp4" // your path
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />

      {/* Content */}
      <div className="relative mx-auto flex max-w-5xl flex-col gap-8 px-6 pb-20 pt-10">
        {/* Heading */}
        <div>
          <h1 className="font-heading font-extrabold leading-tight text-[32px] md:text-[56px] lg:text-[96px]">
            About <span className="text-gold">Nutri Tribe</span>
          </h1>
        </div>

        {/* Paragraph block – smaller text */}
        <div className="max-w-4xl space-y-3 font-medium leading-relaxed text-white text-[14px] md:text-[18px] lg:text-[22px]">
          <p>
            Rooted in the heritage of Mithila, Nutri Tribe celebrates the legacy
            of Makhana, one of India&apos;s oldest and most nutrient‑rich
            superfoods.
          </p>
          <p>
            For centuries, the Mallah community has mastered the art of
            harvesting lotus seeds, yet despite Bihar producing nearly 90% of
            the world&apos;s makhana, these skilled farmers were rarely
            recognized.
          </p>
          <p>
            Nutri Tribe was created to change that. Through ethical sourcing,
            fair trade, and a transparent pond‑to‑plate process, every pack you
            open carries purity, authenticity, and respect for the people who
            cultivate it.
          </p>
          <p>
            From hand‑harvested seeds to slow roasting, every step honors
            tradition while meeting modern hygiene standards. We are not just a
            brand—we&apos;re a movement supporting farmers, sustainability, and
            honest nutrition.
          </p>
        </div>
      </div>
    </section>
  );
}
