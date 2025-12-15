import React from 'react';
import { ArrowRight } from 'lucide-react';

/* NOTE: 
   1. Place your background image in public/ folder and name it 'hero-bg.jpg'
   2. In a real project, replace <a> with <Link> from 'next/link'
   3. Replace <img> with <Image> from 'next/image'
*/

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* --- BACKGROUND IMAGE --- */}
      <div className="absolute inset-0">
        {/* Replace src with your actual image path */}
        <img
          src="/hero-bg.jpg" 
          alt="Nutri Tribe Hero Background"
          className="h-full w-full object-cover"
        />
        {/* Dark Overlay: Makes the text readable against the busy background */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* --- HERO CONTENT --- */}
      {/* z-10 ensures this sits above the background but below the fixed Header (z-50) */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        
        {/* HEADLINE TEXT */}
        {/* Using inline styles for the 'outline' text effect seen in your screenshot */}
        <h1 className="max-w-6xl text-5xl md:text-7xl lg:text-8xl font-black tracking-widest uppercase leading-tight font-sans">
          
          {/* Outline Style: Transparent fill, White stroke */}
          <span 
            className="block mb-2 md:mb-4" 
            style={{ 
              WebkitTextStroke: '2px white', 
              color: 'transparent' 
            }}
          >
            Guilt-Free
          </span>
          
          <span 
            className="block mb-2 md:mb-4" 
            style={{ 
              WebkitTextStroke: '2px white', 
              color: 'transparent' 
            }}
          >
            Snacking, Packed
          </span>
          
          {/* Filled Style: Solid White for emphasis */}
          <span 
            className="block text-white" 
            style={{ 
              textShadow: '0 4px 20px rgba(0,0,0,0.5)' 
            }}
          >
            With Power
          </span>
        </h1>

        {/* BUTTONS */}
        <div className="mt-12 flex flex-col md:flex-row gap-6 items-center w-full justify-center px-4">
          
          {/* Shop Button (Yellow) */}
          <a 
            href="/shop" 
            className="group relative w-full md:w-auto min-w-[200px] px-8 py-4 bg-[#F3B84F] text-black font-bold text-lg uppercase tracking-widest hover:bg-[#ffc96b] transition-all transform hover:-translate-y-1 shadow-lg"
          >
            Shop Now
            <ArrowRight className="inline-block ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Contact Button (Transparent/White) */}
          <a 
            href="/contact" 
            className="group w-full md:w-auto min-w-[200px] px-8 py-4 border-2 border-white text-white font-bold text-lg uppercase tracking-widest hover:bg-white hover:text-black transition-all transform hover:-translate-y-1"
          >
            Contact Us
          </a>

        </div>
      </div>
    </section>
  );
};

export default Hero;