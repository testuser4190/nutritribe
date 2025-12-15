import React, { useState, useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import { Search, ShoppingCart, Star, Gift, Flame, ChefHat } from "lucide-react";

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

// --- TYPES ---
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  weight: string;
  rating: number;
}

// --- MOCK DATA ---
const ALL_PRODUCTS: Product[] = [
  { id: 1, name: "Salt & Pepper", category: "Roasted", price: 200, image: "/products/mak-salt-pepper.png", weight: "90g", rating: 4.5 },
  { id: 2, name: "Peri Peri", category: "Roasted", price: 200, image: "/products/mak-peri-peri.png", weight: "90g", rating: 4.9 },
  { id: 3, name: "Cream Onion", category: "Roasted", price: 200, image: "/products/mak-cream-onion.png", weight: "90g", rating: 4.6 },
  { id: 4, name: "Tangy Tomato", category: "Roasted", price: 200, image: "/products/mak-tomato.png", weight: "90g", rating: 4.4 },
  { id: 5, name: "Raw Makhana", category: "Raw", price: 450, image: "/products/mak-raw.png", weight: "250g", rating: 5.0 },
  { id: 6, name: "Premium Gift Box", category: "Gifts", price: 999, image: "/products/gift-box.png", weight: "500g", rating: 4.9 },
  { id: 7, name: "Mint & Lime", category: "Roasted", price: 200, image: "/products/mak-mint.png", weight: "90g", rating: 4.3 },
  { id: 8, name: "Jaggery Coat", category: "Sweet", price: 220, image: "/products/mak-jaggery.png", weight: "90g", rating: 4.8 },
];

const CATEGORIES = ["All", "Roasted", "Raw", "Sweet", "Gifts", "Favorites"];

const HERO_CATEGORIES = [
  { 
    id: "Roasted", 
    label: "Mak'n'Pop", 
    desc: "Crunchy Flavored Snacks", 
    icon: <Flame size={28} />,
    color: "from-orange-400 to-red-500"
  },
  { 
    id: "Favorites", 
    label: "User's Fav", 
    desc: "Top Rated Picks", 
    icon: <Star size={28} />,
    color: "from-yellow-400 to-orange-500"
  },
  { 
    id: "Gifts", 
    label: "Recommended", 
    desc: "Gifting & Bundles", 
    icon: <Gift size={28} />,
    color: "from-purple-400 to-pink-500"
  },
  { 
    id: "Raw", 
    label: "Essentials", 
    desc: "Raw & Cooking", 
    icon: <ChefHat size={28} />,
    color: "from-green-400 to-emerald-600"
  }
];

// --- PRODUCT CARD COMPONENT ---
const ShopProductCard = ({ product }: { product: Product }) => {
  return (
    <Link href={`/shop/${product.id}`}>
      <div className="group relative w-full h-[360px] flex flex-col rounded-t-[100px] bg-gradient-to-b from-[#E3D5C0] to-[#DEA381] overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-[#F3B84F]/30 cursor-pointer">
        
        {/* Image Area */}
        <div className="h-[60%] w-full flex items-center justify-center p-4 relative z-10">
          <div className="absolute inset-0 bg-white/20 rounded-t-[100px] blur-xl scale-75 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <img 
            src={product.image} 
            alt={product.name}
            onError={(e) => {
              const target = e.currentTarget;
              target.onerror = null; 
              target.src = "https://placehold.co/300x300/E3D5C0/5D3A2A?text=Nutri+Tribe"; 
            }} 
            className="h-full w-full object-contain drop-shadow-xl transform transition-transform duration-500 group-hover:scale-110" 
          />
          <div className="absolute top-4 right-4 bg-white/90 text-[#5D3A2A] text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            {product.weight}
          </div>
        </div>

        {/* Info Area */}
        <div className="h-[40%] w-full bg-[#5D3A2A] flex flex-col items-center justify-center text-center px-4 relative z-20">
          <div className="absolute -top-6 left-0 w-full h-12 bg-[#5D3A2A] rounded-t-[50%] scale-x-150"></div>
          <h3 className="text-[#F3B84F] font-serif text-xl font-bold tracking-wide mb-1 z-10">{product.name}</h3>
          <p className="text-white/80 text-xs uppercase tracking-widest mb-3 z-10">{product.category}</p>
          <div className="flex items-center justify-between w-full mt-2 z-10 px-4">
            <span className="text-white font-bold text-lg">₹{product.price}</span>
            <button 
              className="bg-[#F3B84F] hover:bg-[#d9a342] text-[#3E2723] p-2 rounded-full transition-colors shadow-lg"
              onClick={(e) => {
                e.preventDefault(); 
                // Add cart logic here later
              }}
            >
               <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

// --- SHOP PAGE ---
export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    const grid = document.getElementById("product-grid");
    if (grid) {
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const filteredProducts = ALL_PRODUCTS.filter(product => {
    let matchesCategory = true;

    if (activeCategory === "All") {
      matchesCategory = true;
    } else if (activeCategory === "Favorites") {
      matchesCategory = product.rating >= 4.8;
    } else {
      matchesCategory = product.category === activeCategory;
    }

    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Head><title>Shop | Nutri Tribe</title></Head>
      
      <div className="min-h-screen bg-[#3E2723] font-sans">
        
        {/* 1. Page Title / Hero (ANIMATED) */}
        <div className="pt-20 pb-10 px-4 bg-[#5D3A2A] text-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[url('/assets/pattern.png')]"></div>
           <FadeInSection>
             <h1 className="relative z-10 text-4xl md:text-6xl font-black text-[#F3B84F] tracking-widest uppercase drop-shadow-lg" 
                 style={{ fontFamily: 'serif' }}>
               The Pantry
             </h1>
             <p className="relative z-10 text-white/80 mt-2 max-w-md mx-auto">
               Explore our range of guilt-free, roasted Makhana snacks.
             </p>
           </FadeInSection>
        </div>

        {/* 2. VISUAL CATEGORY SELECTOR (ANIMATED) */}
        <div className="bg-[#5D3A2A] pb-12 px-4">
           <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
              {HERO_CATEGORIES.map((cat, index) => (
                <FadeInSection key={cat.id} delay={index * 100} className="h-full">
                  <button 
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`group relative h-40 w-full rounded-2xl overflow-hidden border-2 transition-all duration-300 text-left p-6 flex flex-col justify-between
                      ${activeCategory === cat.id ? 'border-[#F3B84F] ring-2 ring-[#F3B84F]/50 scale-105 z-10' : 'border-transparent hover:border-white/20 hover:-translate-y-1'}
                    `}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                    <div className="absolute inset-0 bg-[#3E2723]/40"></div>
                    
                    <div className={`relative z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-[#F3B84F] group-hover:bg-[#F3B84F] group-hover:text-[#3E2723] transition-colors`}>
                      {cat.icon}
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-white font-serif font-bold text-xl leading-none mb-1">{cat.label}</h3>
                      <p className="text-white/60 text-xs uppercase tracking-wider">{cat.desc}</p>
                    </div>
                  </button>
                </FadeInSection>
              ))}
           </div>
        </div>

        {/* 3. Controls Bar */}
        <div className="sticky top-[70px] z-40 bg-[#3E2723]/95 backdrop-blur-md border-y border-[#F3B84F]/20 shadow-xl animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row gap-4 justify-between items-center">
            
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
              <div className="flex gap-2 md:gap-4">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`
                      px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all
                      ${activeCategory === cat 
                        ? "bg-[#F3B84F] text-[#3E2723] shadow-[0_0_15px_rgba(243,184,79,0.4)]" 
                        : "bg-[#5D3A2A] text-white hover:bg-[#724835] border border-[#F3B84F]/30"}
                    `}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full md:w-64">
              <input 
                type="text" 
                placeholder="Search snacks..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#2A1B16] border border-[#F3B84F]/30 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-[#F3B84F] focus:ring-1 focus:ring-[#F3B84F]"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            </div>
          </div>
        </div>

        {/* 4. Product Grid (ANIMATED) */}
        <div id="product-grid" className="max-w-7xl mx-auto px-4 py-12 min-h-[60vh]">
          <div className="flex items-center gap-2 mb-6">
              <div className="h-1 w-8 bg-[#F3B84F]"></div>
              <h2 className="text-white font-serif text-2xl">Showing: <span className="text-[#F3B84F]">{activeCategory}</span></h2>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
              {filteredProducts.map((product, index) => (
                <FadeInSection key={product.id} delay={index * 100}>
                  <ShopProductCard product={product} />
                </FadeInSection>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-white/50">
              <Search size={48} className="mb-4 opacity-50" />
              <h3 className="text-xl font-bold">No products found</h3>
              <p>Try adjusting your search or filter.</p>
            </div>
          )}
        </div>

      </div>
    </>
  );
}