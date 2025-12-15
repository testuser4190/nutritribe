export function PanIndiaSection() {
  return (
    <section className="bg-black py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        
        {/* Heading + subtitle centered */}
        {/* Added z-20 relative to ensure text sits above map if they ever touch */}
        <div className="text-center relative z-20">
          
          {/* Reduced size: lg:text-[96px] -> lg:text-[72px] */}
          <h2 className="font-heading font-extrabold leading-tight text-[32px] md:text-[52px] lg:text-[72px] tracking-[0.08em] text-white">
            PAN INDIA DELIVERY
          </h2>
          
          {/* Subtitle */}
          <p className="mt-4 font-medium text-[18px] md:text-[24px] lg:text-[32px] text-white">
            From Mithila to every corner of India.
          </p>
        </div>

        {/* Map + collage row */}
        {/* Changed -mt-8 to mt-12 so the map pushes down and doesn't cover the text */}
        <div className="mt-12 flex flex-col items-center md:flex-row md:justify-between relative z-10">
          
          {/* Left: India map */}
          {/* Kept the 60% width and scale so the map still looks big and impressive */}
          <div className="w-full md:w-[60%] flex justify-center md:justify-start">
            <div className="relative w-full max-w-[800px]">
              <img
                src="/images/india-map.png"
                alt="India map"
                className="w-full h-auto object-contain md:scale-110 md:-ml-10"
              />
            </div>
          </div>

          {/* Right: collage */}
          <div className="w-full md:w-[35%] flex justify-center md:justify-end mt-10 md:mt-0 relative">
            <div className="overflow-hidden rounded-xl border border-white/20 bg-black/40 shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
              <img
                src="/images/pan-collage.png"
                alt="Families enjoying Nutri Tribe snacks across India"
                className="w-[300px] h-auto md:w-[356px] md:h-[422px] object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}