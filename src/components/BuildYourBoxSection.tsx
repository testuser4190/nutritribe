import React from "react";

type BuildStep = "box" | "snack" | "message";

export function BuildYourBoxSection() {
  const steps: { id: BuildStep; label: string }[] = [
    { id: "box", label: "Choose your Box" },
    { id: "snack", label: "Add a Snack" },
    { id: "message", label: "Add a Message" },
  ];

  return (
    <section className="relative py-20 text-white overflow-hidden min-h-[80vh] flex items-center">
      <img
        src="/images/build-box.png"
        alt="Build your own gift box background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <h2 className="font-sans font-extrabold text-[28px] md:text-[40px] lg:text-[48px]">
          Build Your Own Gift Box
        </h2>
        <p className="mt-3 text-[14px] md:text-[18px] text-white/90">
          Craft a personalised hamper with your favourite NutriTribe flavours.
        </p>

        <p className="mt-6 text-[14px] md:text-[16px] text-white/80 uppercase tracking-widest">
          Custom gift box
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 md:flex-row md:justify-center">
          {steps.map((step) => (
            <button
              key={step.id}
              type="button"
              className="w-full max-w-xs rounded-full border border-white/40 bg-black/60 px-6 py-3 text-[14px] md:text-[16px] hover:bg-[#F3A213] hover:text-black hover:border-transparent transition-all duration-300"
            >
              {step.label}
            </button>
          ))}
        </div>

        <form className="mt-12">
          <button
            type="submit"
            className="rounded-full bg-[#F3A213] px-10 py-4 text-[14px] md:text-[16px] font-semibold uppercase tracking-[0.2em] text-black shadow-lg hover:bg-[#ffbe3a] transition-colors transform hover:-translate-y-1"
          >
            Start Building
          </button>
        </form>
      </div>
    </section>
  );
}