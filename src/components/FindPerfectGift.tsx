import React from "react";

type Option = {
  value: string;
  label: string;
};

const OCCASIONS: Option[] = [
  { value: "", label: "Select Occasion" },
  { value: "diwali", label: "Diwali" },
  { value: "weddings", label: "Weddings" },
  { value: "corporate", label: "Corporate" },
  { value: "birthday", label: "Birthdays" },
];

const SORT_OPTIONS: Option[] = [
  { value: "", label: "Sort By" },
  { value: "price_low_high", label: "Price: Low to High" },
  { value: "price_high_low", label: "Price: High to Low" },
  { value: "bestseller", label: "Best Sellers" },
];

export function FindPerfectGift() {
  return (
    <section className="relative py-16 text-white overflow-hidden bg-black">
      <img
        src="/images/find-perfect-bg.jpg"
        alt="Find the perfect gift background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative mx-auto max-w-6xl px-6">
        <h2 className="font-sans font-extrabold text-center text-[28px] md:text-[40px] lg:text-[48px]">
          FIND THE <span className="text-[#F3A213]">PERFECT</span> GIFT
        </h2>

        <form className="mt-8 rounded-[40px] border border-[#F3A213]/50 bg-black/60 px-4 py-4 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Occasion select */}
            <div className="w-full md:flex-1">
              <label htmlFor="occasion" className="sr-only">Occasion</label>
              <select
                id="occasion"
                name="occasion"
                className="w-full rounded-full bg-black/80 px-4 py-3 text-[14px] md:text-[16px] outline-none focus:ring-2 focus:ring-[#F3A213] border border-white/20 text-white"
                defaultValue=""
              >
                {OCCASIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Sort select */}
            <div className="w-full md:flex-1">
              <label htmlFor="sort" className="sr-only">Sort By</label>
              <select
                id="sort"
                name="sort"
                className="w-full rounded-full bg-black/80 px-4 py-3 text-[14px] md:text-[16px] outline-none focus:ring-2 focus:ring-[#F3A213] border border-white/20 text-white"
                defaultValue=""
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto rounded-full bg-[#F3A213] px-8 py-3 text-[14px] md:text-[16px] font-semibold uppercase tracking-[0.15em] text-black hover:bg-[#ffbe3a] transition-colors"
            >
              Find Gifts
            </button>
          </div>
        </form>

        <div className="mt-10 flex justify-center">
          <img
            src="/images/gift-tubes-row.png"
            alt="Nutri Tribe gift tubes"
            className="w-full max-w-3xl object-contain"
          />
        </div>
      </div>
    </section>
  );
}