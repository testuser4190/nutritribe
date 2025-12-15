import React, { useState, useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link"; 
import { 
  Search, ShoppingCart, User, ArrowRight, Gift, Menu, X, ShoppingBag, ChevronRight,
  Star, Heart, ThumbsUp, Smile, Phone, Mail, MapPin, Linkedin, MessageCircle, Instagram, Quote
} from "lucide-react";

// --- 1. ANIMATION WRAPPER ---
const FadeInSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); 
        }
      },
      { threshold: 0.1 } 
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-1000 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  weight: string;
}

// --- DATA ---
const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "Salt & Pepper", 
    price: 200, 
    image: "/products/mak-salt-pepper.png", 
    weight: "90g" 
  },
  { 
    id: 2, 
    name: "Peri Peri", 
    price: 200, 
    image: "/products/mak-peri-peri.png", 
    weight: "90g" 
  },
  { 
    id: 3, 
    name: "Cream Onion", 
    price: 200, 
    image: "/products/mak-cream-onion.png", 
    weight: "90g" 
  },
];

// --- HOOKS ---
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [hasStarted, end, duration]);

  return { count, countRef };
};

// --- HERO COMPONENTS ---
const SnacksHero = () => (
  // Hero already has fadeIn from original code, kept as is.
  <section className="relative h-screen w-full overflow-hidden animate-fadeIn">
    <div className="absolute inset-0">
      <img src="/hero-bg.jpg" alt="Snacks Background" className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
      <div className="absolute inset-0 bg-black/40"></div>
    </div>
    <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
      <h1 className="max-w-6xl text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-widest uppercase leading-tight font-sans select-none">
        <span className="block mb-2 md:mb-4" style={{ WebkitTextStroke: '1px white', color: 'transparent' }}>Guilt-Free</span>
        <span className="block mb-2 md:mb-4" style={{ WebkitTextStroke: '1px white', color: 'transparent' }}>Snacking, Packed</span>
        <span className="block text-white" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>With Power</span>
      </h1>
      <div className="mt-8 md:mt-12 flex flex-col md:flex-row gap-4 md:gap-6 items-center w-full justify-center px-4">
        <Link href="/shop" className="group w-full md:w-auto min-w-[200px] px-8 py-3 md:py-4 bg-[#F3B84F] text-black font-bold text-lg uppercase tracking-widest hover:bg-[#ffc96b] transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center">
          Shop Now <ArrowRight className="inline-block ml-3 w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  </section>
);

// --- STATS ---
const CounterItem = ({ target, label, iconSrc }: { target: number, label: string, iconSrc: string }) => {
  const { count, countRef } = useCounter(target);
  return (
    <div ref={countRef} className="flex flex-col items-center justify-center text-center w-1/3 px-2">
      <div className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 mb-2 sm:mb-4 relative">
        <img src={iconSrc} alt={label} className="w-full h-full object-contain filter brightness-0 invert" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
      </div>
      <h3 className="text-white font-bold text-lg sm:text-3xl md:text-5xl lg:text-6xl tracking-tight">{count >= 1000 ? `${(count / 1000).toFixed(0)}K+` : count}</h3>
      <p className="text-white/90 font-medium text-[10px] sm:text-sm md:text-xl mt-1 leading-tight">{label}</p>
    </div>
  );
};

const StatsSection = () => (
  <section className="w-full bg-gradient-to-b from-[#F5B540] to-[#A55E40] py-8 sm:py-16 md:py-20">
    <div className="max-w-7xl mx-auto px-4">
      {/* ANIMATED */}
      <FadeInSection>
        <div className="flex flex-row justify-between items-start w-full">
          <CounterItem target={10000} label="Farmer's Associated" iconSrc="/icons/farmer.png" />
          <CounterItem target={10000} label="Lives Impacted" iconSrc="/icons/lives.png" />
          <CounterItem target={10000} label="CO2 Reduction" iconSrc="/icons/co2.png" />
        </div>
      </FadeInSection>
    </div>
  </section>
);

// --- ARCH CARD COMPONENT (ORIGINAL IMAGE BASED) ---
const FullHeightArchCard = ({ product }: { product: Product }) => {
  return (
    <div className="
      w-full flex flex-col bg-transparent
      h-[380px] md:h-[500px] lg:h-full 
    ">
      <div className="relative h-[75%] w-full group overflow-hidden z-10">
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-end pb-6 md:pb-10">
            <img src={product.image} alt={product.name} className="w-[55%] h-[55%] md:w-[60%] md:h-[60%] object-contain drop-shadow-2xl transform transition-transform duration-500 group-hover:scale-105" />
          </div>
          {/* ORIGINAL IMAGE IMPLEMENTATION */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <img src="/assets/arch-frame.png" alt="Arch Frame" className="w-full h-full object-fill" />
          </div>
      </div>
      <div className="h-[25%] w-full z-20 flex flex-col items-center justify-center border-t border-[#3E2723]/30 shadow-[inset_0_10px_20px_rgba(0,0,0,0.2)] px-2 text-center pb-2" style={{ background: 'radial-gradient(circle at center, #DFA37E 0%, #A76042 100%)' }}>
        <h3 className="text-white font-black text-xs md:text-base lg:text-lg uppercase tracking-tight leading-none mb-1 shadow-sm truncate w-full px-1" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>{product.name}</h3>
        <p className="text-[#3E2723] font-bold text-xs md:text-sm mb-2">₹{product.price}</p>
        
        <Link href="/shop" className="px-4 py-1.5 md:px-6 md:py-2 bg-[#3E2723] hover:bg-[#5D3A2A] text-[#F3B84F] font-bold rounded-full shadow-lg transform active:scale-95 transition-all flex items-center gap-1 md:gap-2 text-[10px] md:text-xs uppercase tracking-wide">
          <ShoppingBag size={12} className="md:w-4 md:h-4" /> Buy Now
        </Link>
      </div>
    </div>
  );
};

// --- WHO ARE WE SECTION ---
const WhoAreWeSection = () => {
  return (
    <section className="relative w-full aspect-[4/5] md:aspect-[16/9] bg-[#5D3A2A]">
      <div className="absolute inset-0 z-0">
        <img src="/assets/about-bg.png" alt="Who Are We Background" className="w-full h-full object-fill" />
      </div>
      <div className="absolute inset-0 z-10 flex flex-col items-center w-full h-full font-sans">
          <div className="w-full h-[25%] flex items-end justify-center pb-[20%] md:pb-[10%]">
             {/* ANIMATED */}
             <FadeInSection>
                <h2 className="font-black text-white uppercase drop-shadow-2xl tracking-widest text-center leading-none" style={{ fontSize: 'clamp(2rem, 5vw, 5rem)', textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>Who Are We?</h2>
             </FadeInSection>
          </div>
          <div className="w-[70%] h-[25%] flex items-center justify-center text-center mt-[8%] pt-[70px] md:pt-0">
            {/* ANIMATED */}
            <FadeInSection delay={200}>
              <p className="text-white font-medium leading-relaxed drop-shadow-md" style={{ fontSize: 'clamp(0.9rem, 1.75vw, 2rem)' }}>
                <span className="font-bold text-[#3E2723]">Nutri Tribe</span> is more than just a snack brand – it's a movement that celebrates tradition, health, and sustainability. We bring you premium, roasted <span className="font-bold">Makhana (Fox Nuts)</span> directly from the fields of Mithila, powered by the hardworking hands of the <span className="font-bold">Mallah community</span>.
              </p>
            </FadeInSection>
          </div>
          <div className="w-[85%] h-[45%] flex flex-col items-center justify-start text-center md:space-y-[3%] pt-[60px] mt-[10px] md:pt-0 md:mt-0">
            {/* ANIMATED */}
            <FadeInSection delay={400} className="flex flex-col items-center">
              <p className="text-white/90 font-medium leading-relaxed drop-shadow-md mb-4" style={{ fontSize: 'clamp(0.9rem, 1.75vw, 2rem)' }}>
                Our mission is to redefine healthy snacking by offering delicious, nutrient-rich Makhana in exciting flavors. Every pack tells a story of purity, heritage, and empowerment.
              </p>
              <Link href="/story" className="bg-[#3E2723] hover:bg-[#2a1a15] text-[#F3B84F] font-bold rounded-full shadow-xl flex items-center gap-2 uppercase tracking-wider transition-all active:scale-95" style={{ fontSize: 'clamp(0.7rem, 1.2vw, 1.5rem)', padding: '0.8em 2.5em' }}>
                Know More <ChevronRight className="w-[1.2em] h-[1.2em]" />
              </Link>
            </FadeInSection>
          </div>
      </div>
    </section>
  );
};

// --- WALL SECTION (SHOP) --- 
// *** NO ANIMATION WRAPPER HERE AS REQUESTED ***
const FeaturedProductsSection = () => {
  return (
    <section className="w-full bg-[#5D3A2A]">
      <div className="w-full py-6 md:py-8 flex items-center justify-center relative z-20 border-b border-[#F3B84F]/30" style={{ background: 'radial-gradient(circle at center, #DFA37E 0%, #A76042 100%)', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)' }}>
         <h2 className="text-3xl md:text-5xl font-black tracking-[0.2em] uppercase text-transparent select-none drop-shadow-xl" style={{ WebkitTextStroke: '2px #5D3A2A', textShadow: '4px 4px 10px rgba(0,0,0,0.3)' }}>Our Collection</h2>
      </div>
      <div className="relative w-full mx-auto">
        <div className="absolute inset-0 z-0">
          <img src="/assets/background-wall.jpg" alt="Background Wall" className="w-full h-full object-cover opacity-100" />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-0 w-full h-auto lg:h-[504px] items-end">
           {PRODUCTS.slice(0, 3).map((product, index) => (
             <div key={product.id} className={`h-full ${index === 2 ? "hidden md:block" : ""}`}>
               <FullHeightArchCard product={product} />
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

// --- MARQUEE ---
const MarqueeBar = () => (
  // ANIMATED
  <FadeInSection>
    <div className="relative w-full bg-[#5D4037] py-4 md:py-6 overflow-hidden border-y-4 border-[#3E2723]">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(20)].map((_, i) => (
            <span key={i} className="mx-4 md:mx-8 text-2xl md:text-5xl font-light tracking-[0.15em] text-transparent" style={{ WebkitTextStroke: '1px white' }}>
              SNACK <span className="text-white font-bold">*</span> BOLD <span className="text-white font-bold">*</span> LIVE <span className="text-white font-bold">*</span> ROOTED
            </span>
        ))}
      </div>
      <style>{`@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } } .animate-marquee { animation: marquee 30s linear infinite; }`}</style>
    </div>
  </FadeInSection>
);

// --- BLOG SECTION ---
const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      title: "Healthy Snacking Habits",
      excerpt: "Discover how to maintain a balanced diet without sacrificing taste.",
      image: "/blog1.jpg", 
    },
    {
      id: 2,
      title: "The Story of Makhana",
      excerpt: "Trace the roots of fox nuts from the ponds of Bihar to your plate.",
      image: "/blog2.jpg", 
    },
    {
      id: 3,
      title: "Recipes with a Crunch",
      excerpt: "Creative ways to use our flavored makhanas in your daily meals.",
      image: "/blog3.jpg", 
    },
  ];

  return (
    <section className="w-full -mt-1">
      <div className="w-full py-8 md:py-10 bg-[#B97450] text-center shadow-md relative z-10 border-t-2 border-[#DEA381]/30">
        {/* ANIMATED */}
        <FadeInSection>
          <h2 className="text-4xl md:text-6xl font-normal text-white tracking-wide font-serif">
            Latest Stories
          </h2>
        </FadeInSection>
      </div>

      <div className="w-full py-12 md:py-16 bg-gradient-to-b from-[#B57051] to-[#DEA381]">
        <div className="w-full px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
            {blogs.map((blog, index) => (
              // ANIMATED
              <FadeInSection key={blog.id} delay={index * 150} className="h-full">
                <Link href="/blog" className="h-full block">
                  <div className="flex flex-col items-center text-center group cursor-pointer h-full">
                      <div className="w-full aspect-[4/3] overflow-hidden mb-4 md:mb-6 border-[6px] border-[#B97450]/20 shadow-xl transition-transform duration-500 group-hover:scale-105 bg-black/10 rounded-lg">
                      <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-2 md:space-y-3 w-full px-2">
                      <h3 className="text-2xl md:text-3xl font-serif text-[#3E2723] font-bold tracking-wide group-hover:text-white transition-colors">{blog.title}</h3>
                      <p className="text-lg md:text-xl text-[#3E2723] font-serif font-light tracking-wide">{blog.excerpt}</p>
                      </div>
                  </div>
                </Link>
              </FadeInSection>
            ))}
          </div>
          <div className="mt-16 text-center">
            {/* ANIMATED */}
            <FadeInSection delay={300}>
              <Link href="/blog" className="inline-flex items-center gap-2 px-8 py-3 bg-[#3E2723] text-[#F3B84F] font-bold rounded-full shadow-lg hover:bg-[#2a1a15] transition-all transform hover:-translate-y-1 uppercase tracking-wider">
                View All Posts <ArrowRight size={20} />
              </Link>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- CUSTOMER REVIEW SECTION (Redesigned) ---
const CustomerReviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Anjali P.",
      role: "Verified Buyer",
      review: "The Peri Peri flavor is absolutely addictive! Finally, a guilt-free snack that actually tastes good.",
    },
    {
      id: 2,
      name: "Rahul S.",
      role: "Fitness Enthusiast",
      review: "Love the packaging and the crunch. It's become my go-to pre-workout snack. Highly recommend!",
    },
    {
      id: 3,
      name: "Sneha K.",
      role: "Food Blogger",
      review: "Gifted the hamper to my family, and they loved the variety. The aesthetics are top-notch.",
    },
    {
      id: 4,
      name: "Vikram R.",
      role: "Verified Buyer",
      review: "Authentic taste and very fresh. I appreciate the eco-friendly approach Nutri Tribe is taking.",
    },
  ];

  return (
    <section className="w-full py-20 bg-[#3E2723] relative overflow-hidden -mt-1 border-t-8 border-[#F3B84F]">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="#F3B84F" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotPattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ANIMATED */}
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-[#F3B84F] tracking-wide font-serif mb-4">
              Loved by the Tribe
            </h2>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              See what our community has to say about their snacking revolution.
            </p>
          </div>
        </FadeInSection>

        {/* ANIMATED */}
        <FadeInSection delay={200}>
          <div className="flex overflow-x-auto pb-12 gap-8 snap-x snap-mandatory scrollbar-hide">
            {reviews.map((review) => (
              <div 
                key={review.id} 
                className="min-w-[300px] md:min-w-[400px] bg-white rounded-2xl p-8 shadow-2xl relative snap-center transform transition-transform hover:-translate-y-2"
              >
                <div className="absolute -top-6 right-8 w-12 h-12 bg-[#F3B84F] rounded-full flex items-center justify-center shadow-lg">
                  <Quote size={24} className="text-[#3E2723] fill-current" />
                </div>

                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="text-[#F3B84F] fill-current" />
                  ))}
                </div>

                <p className="text-gray-600 text-lg italic mb-6 leading-relaxed">
                  "{review.review}"
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  <div className="w-12 h-12 bg-[#3E2723] rounded-full flex items-center justify-center text-[#F3B84F] font-bold text-xl">
                      {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#3E2723] text-lg">{review.name}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="min-w-[20px] md:min-w-[40px]"></div>
          </div>
        </FadeInSection>
      </div>
      
      <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
    </section>
  );
};

// --- INSTAGRAM SECTION (Redesigned) ---
const InstagramSection = () => {
  const images = Array(10).fill("/placeholder-insta.jpg"); 

  return (
    <section className="w-full py-20 bg-[#FDFBF7] relative overflow-hidden">
      {/* ANIMATED */}
      <FadeInSection>
        <div className="text-center mb-12 px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3E2723] tracking-wide mb-3">
            Join the <span className="text-[#F3B84F]">#NutriTribe</span>
          </h2>
          <p className="text-gray-500">Follow us for daily crunch updates, recipes, and vibes.</p>
          
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-8 py-3 bg-white border-2 border-[#3E2723] text-[#3E2723] font-bold rounded-full hover:bg-[#3E2723] hover:text-white transition-all uppercase tracking-wider"
          >
            <Instagram size={20} /> Follow @nutritribe
          </a>
        </div>
      </FadeInSection>

      {/* ANIMATED */}
      <FadeInSection delay={200}>
        <div className="relative w-full overflow-hidden">
          <div className="flex whitespace-nowrap animate-scroll">
            {[...images, ...images].map((_, i) => (
              <div 
                key={i} 
                className="inline-block w-[200px] h-[200px] md:w-[300px] md:h-[300px] mx-2 md:mx-4 flex-shrink-0 rounded-2xl overflow-hidden relative group cursor-pointer"
              >
                <img 
                  src={`https://placehold.co/400x400/3E2723/F3B84F?text=Post+${i+1}`} 
                  alt="Instagram Post" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Instagram size={32} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      <style>{`
        @keyframes scroll { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        } 
        .animate-scroll { 
          animation: scroll 40s linear infinite; 
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

// --- MAIN PAGE ---
export default function Home() {
  return (
    <>
      <Head><title>Home | Nutri Tribe</title></Head>
      <main className="min-h-screen bg-neutral-900 overflow-x-hidden font-sans">
        <SnacksHero />
        <StatsSection />
        <FeaturedProductsSection />
        <WhoAreWeSection />
        <MarqueeBar />
        <BlogSection />
        <CustomerReviews />
        <InstagramSection />
      </main>
    </>
  );
}