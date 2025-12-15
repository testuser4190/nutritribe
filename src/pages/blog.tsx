import React, { useState, useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import { Search, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

// --- ANIMATION WRAPPER (Consistent with Homepage) ---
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

// --- TYPES ---
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
}

interface SidebarProduct {
  id: number;
  name: string;
  image: string;
}

// --- MOCK DATA ---
const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Why Makhana is the Ultimate Healthy Snack?",
    excerpt: "Makhana, also known as fox nuts, is a super-light yet nutrient-dense snack loved for its crunch and natural purity. Rich in protein, magnesium, and antioxidants...",
    image: "/images/blog/bowl-raw.png", 
  },
  {
    id: 2,
    title: "5 Easy Makhana Snack Recipes You Can Make in 10 Minutes",
    excerpt: "Build tasty makhana snacks in minutes using simple ingredients from your kitchen. Perfect for quick, healthy cravings.",
    image: "/images/blog/bowl-orange.png",
  },
  {
    id: 3,
    title: "Behind the Tribe: How Nutri Tribe Sources Premium Makhana",
    excerpt: "Ever wondered what makes Nutri Tribe's makhana so superior? We carefully select high-quality lotus seeds, directly from the source...",
    image: "/images/blog/woman-working.png",
  },
  {
    id: 4,
    title: "Weight Loss Friendly: How Makhana Helps Reduce Cravings",
    excerpt: "Makhana is naturally low in calories yet rich in fiber, helping you stay fuller for longer without overeating.",
    image: "/images/blog/bowl-green.png",
  },
];

const SIDEBAR_PRODUCTS: SidebarProduct[] = [
  { id: 1, name: "Sea Salt & Pepper", image: "/products/mak-salt-pepper.png" },
  { id: 2, name: "Cream & Onion", image: "/products/mak-cream-onion.png" },
  { id: 3, name: "Peri Peri", image: "/products/mak-peri-peri.png" },
];

const FAQS = [
  { question: "What makes makhana a healthy snack?", answer: "Makhana is gluten-free, low in calories, and high in protein and antioxidants, making it a perfect guilt-free superfood." },
  { question: "How does Nutri Tribe source its makhana?", answer: "We work directly with the Mallah community in Mithila, ensuring fair trade and 100% natural sourcing from traditional ponds." },
  { question: "Can I eat makhana daily?", answer: "Absolutely! It is a great daily supplement for calcium and fiber." },
];

// --- COMPONENTS ---

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-[#F3B84F]/30 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex justify-between items-center text-left focus:outline-none"
      >
        <span className="text-[#3E2723] font-bold text-lg">{question}</span>
        {isOpen ? <ChevronUp className="text-[#F3B84F]" /> : <ChevronDown className="text-[#F3B84F]" />}
      </button>
      {isOpen && <p className="pb-4 text-[#5D3A2A] animate-fadeIn">{answer}</p>}
    </div>
  );
};

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <Head>
        <title>Wellness Blog | Nutri Tribe</title>
      </Head>

      <div className="min-h-screen bg-[#FFF8E7] font-sans text-[#3E2723]">
        
        {/* 1. HERO HEADER */}
        <div className="bg-[#E3D5C0] pt-16 pb-12 text-center relative overflow-hidden animate-fadeIn">
          <div className="relative z-10 px-4">
             <FadeInSection>
               <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-[#3E2723] mb-2">
                 Nutri Tribe Wellness Blog
               </h1>
               <p className="text-[#5D3A2A] italic font-medium">
                 "Healthy snacking, nutritious living, and everything makhana."
               </p>
             </FadeInSection>
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/20 rounded-full blur-3xl -z-0"></div>
        </div>

        {/* 2. FEATURED IMAGE */}
        <FadeInSection>
          <div className="w-full h-64 md:h-96 relative">
            <img 
              src="/images/legacy-side.png" 
              alt="Mallah Community" 
              onError={(e) => {
                const target = e.currentTarget;
                target.onerror = null; 
                target.src = "https://placehold.co/1200x600/5D3A2A/F3B84F?text=Community+Legacy"; 
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
        </FadeInSection>

        {/* 3. THREE CARDS ROW */}
        <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           {[1, 2, 3].map((i) => (
             <FadeInSection key={i} delay={i * 200}>
               <div className="bg-[#EADBC8] h-48 rounded-lg shadow-lg border-t-4 border-[#F3B84F] flex items-center justify-center hover:transform hover:-translate-y-1 transition-transform">
                  <span className="text-[#5D3A2A]/50 font-bold uppercase">Topic {i}</span>
               </div>
             </FadeInSection>
           ))}
        </div>

        {/* --- NEW SECTION: FEATURED STORIES --- */}
        <FadeInSection>
          <div className="max-w-4xl mx-auto px-4 text-center mt-16 mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#3E2723] mb-3">
              Featured Stories
            </h2>
            {/* Decorative Divider */}
            <div className="w-24 h-1 bg-[#F3B84F] rounded-full mx-auto"></div>
            <p className="mt-4 text-[#5D3A2A] text-lg max-w-2xl mx-auto leading-relaxed">
                Discover the latest insights on makhana, nutrition, and our community stories.
            </p>
          </div>
        </FadeInSection>

        {/* 4. WELLNESS TIP + SEARCH SECTION */}
        <FadeInSection delay={200}>
          <div className="max-w-4xl mx-auto px-4 text-center mb-16">
             <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-[#F3B84F]/20 overflow-hidden">
               <div className="relative z-10">
                 <h3 className="font-bold text-xl tracking-widest uppercase mb-2">Wellness Tip of the Week</h3>
                 <p className="font-serif italic text-lg mb-6 text-[#5D3A2A]">
                   "Choose tasty makhana snacks in minutes using simple ingredients from your kitchen. Perfect for quick, healthy cravings!"
                 </p>
                 
                 <div className="relative max-w-lg mx-auto">
                   <input 
                     type="text"
                     placeholder="Search wellness tips, recipes, makhana..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="w-full pl-6 pr-12 py-3 rounded-full bg-[#EAE0D5] text-[#3E2723] placeholder-[#3E2723]/60 focus:outline-none focus:ring-2 focus:ring-[#F3B84F]"
                   />
                   <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-[#3E2723]" />
                 </div>
               </div>
             </div>
          </div>
        </FadeInSection>

        {/* 5. MAIN CONTENT SPLIT */}
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-12 mb-20">
          
          {/* LEFT COLUMN: ARTICLES */}
          <div className="lg:w-[70%] space-y-12">
            {BLOG_POSTS.map((post, index) => (
              <FadeInSection key={post.id} delay={index * 100}>
                <div className={`flex flex-col md:flex-row gap-6 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                   <div className="w-full md:w-1/2">
                     <img 
                       src={post.image} 
                       alt={post.title} 
                       onError={(e) => {
                         const target = e.currentTarget;
                         target.onerror = null; 
                         target.src = "https://placehold.co/600x400/5D3A2A/F3B84F?text=Nutri+Tribe"; 
                       }}
                       className="rounded-full w-48 h-48 md:w-64 md:h-64 object-cover mx-auto shadow-xl border-4 border-white transition-transform duration-500 hover:scale-105"
                     />
                   </div>
                   <div className="w-full md:w-1/2 text-center md:text-left">
                      <h2 className="text-xl md:text-2xl font-bold font-serif mb-3 leading-tight">{post.title}</h2>
                      <p className="text-sm md:text-base text-[#5D3A2A] mb-4">{post.excerpt}</p>
                      
                      {/* --- LINKED BUTTON --- */}
                      <Link href={`/blog/${post.id}`}>
                          <button className="bg-black text-[#F3B84F] px-6 py-2 text-sm font-bold uppercase tracking-widest hover:bg-[#F3B84F] hover:text-black transition-colors">
                            Read More
                          </button>
                      </Link>
                   </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          {/* RIGHT COLUMN: SIDEBAR */}
          <div className="lg:w-[30%]">
             <FadeInSection delay={200}>
               <div className="mb-12">
                 <h3 className="font-heading font-bold text-xl uppercase tracking-widest mb-6 border-b border-[#3E2723] pb-2">Products</h3>
                 <div className="space-y-8">
                   {SIDEBAR_PRODUCTS.map(product => (
                     <div key={product.id} className="text-center group">
                        <div className="bg-white rounded-xl p-4 shadow-sm mb-3 group-hover:shadow-md transition-shadow">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            onError={(e) => {
                              const target = e.currentTarget;
                              target.onerror = null; 
                              target.src = "https://placehold.co/300x400/FFFFFF/000000?text=Product"; 
                            }}
                            className="h-40 mx-auto object-contain transition-transform group-hover:scale-110" 
                          />
                        </div>
                        <h4 className="font-bold text-sm mb-2">{product.name}</h4>
                        <Link href="/shop">
                          <button className="bg-[#F3B84F] text-[#3E2723] text-xs font-bold px-4 py-1 rounded-full uppercase hover:bg-[#3E2723] hover:text-[#F3B84F] transition-colors">
                            View Product
                          </button>
                        </Link>
                     </div>
                   ))}
                 </div>
               </div>

               <div className="text-center bg-white p-6 rounded-xl shadow-sm">
                  <img src="/images/logo.png" alt="Logo" className="h-12 mx-auto mb-4 object-contain" />
                  <h4 className="font-bold uppercase tracking-widest mb-2 text-sm">About Nutri Tribe</h4>
                  <p className="text-xs text-[#5D3A2A] leading-relaxed">
                    Our Products are inspired by the people and world around us. Authentic, Natural, and Healthy.
                  </p>
               </div>
             </FadeInSection>
          </div>

        </div>

        {/* 6. FAQ SECTION */}
        <div className="bg-[#FFF4E0] py-16">
           <div className="max-w-3xl mx-auto px-4">
             <FadeInSection>
               <h2 className="text-center font-heading font-extrabold text-3xl mb-10 text-[#3E2723]">Frequently Asked Questions</h2>
               <div className="bg-white rounded-2xl p-6 shadow-lg">
                 {FAQS.map((faq, i) => (
                   <FAQItem key={i} question={faq.question} answer={faq.answer} />
                 ))}
               </div>
             </FadeInSection>
           </div>
        </div>

      </div>
    </>
  );
}