export function QuoteStrip() {
  return (
    <section className="relative bg-black">
      <div className="absolute inset-0">
        <img
          src="/images/pond-bg.png"
          alt="Ponds of Mithila"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="font-heading text-2xl font-semibold md:text-3xl">
          “Crafting <span className="text-gold">purity</span> from the ponds of{" "}
          <span className="text-gold">Mithila</span> to your plate”
        </p>
      </div>
    </section>
  );
}
