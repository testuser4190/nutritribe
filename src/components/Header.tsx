import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { Search, ShoppingCart, User, Menu, X, ArrowRight } from "lucide-react";

type NavLink = { label: string; href: string };

interface HeaderProps {
  isHomePage?: boolean;
}

const Header = ({ isHomePage = false }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  // --- SEARCH STATE ---
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // 1. STATE
  const [activeTab, setActiveTab] = useState<"GIFTS" | "SNACKS">("SNACKS");

  // 2. SYNC TABS
  useEffect(() => {
    if (router.pathname.includes("/gifting")) {
      setActiveTab("GIFTS");
    } else {
      setActiveTab("SNACKS");
    }
  }, [router.pathname]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // 3. DETERMINE HEADER STYLE
  const isTranslucent = 
    isHomePage || 
    router.pathname === '/' || 
    router.pathname === '/story' || 
    router.pathname === '/about' ||
    router.pathname.includes('/gifting');

  const handleToggle = (targetMode: "SNACKS" | "GIFTS") => {
    setActiveTab(targetMode);
    if (targetMode === "SNACKS") {
      router.push("/");
    } else {
      router.push("/gifting");
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navLinks: NavLink[] = activeTab === "GIFTS"
    ? [
        { label: "Gift Baskets", href: "/gifting/baskets" },
        { label: "Corporate", href: "/gifting/corporate" },
        { label: "Occasions", href: "/gifting/occasions" },
      ]
    : [
        { label: "Shop", href: "/shop" },
        { label: "Our Story", href: "/story" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ];

  const colors = { gold: "bg-[#F3B84F]", textGold: "text-[#F3B84F]" };
  const isActive = (path: string) => router.pathname === path;
  const isGifting = activeTab === "GIFTS";

  // Premium Animation Bezier Curve
  const ANIMATION_CLASSES = "transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]";

  return (
    <header
      className={`
        w-full z-50 transition-all duration-500 font-sans
        ${isTranslucent
          ? "fixed top-0 left-0 bg-black/50 backdrop-blur-md text-white"
          : "sticky top-0 bg-[#3E2723] shadow-xl border-b border-[#F3B84F]/20 text-white"
        }
      `}
    >
      <div className="relative mx-auto w-full px-4 py-2">

        {/* --- TOGGLE PILL (Switch Tab Animation) --- */}
        <div className="relative z-20 mx-auto mt-2 md:mt-6 h-14 md:h-20 w-full max-w-sm md:max-w-none group">
          <div className="absolute inset-0 rounded-full shadow-xl overflow-hidden flex items-center justify-between transform transition-transform duration-300 hover:scale-[1.02]">
            {/* Background Base */}
            <div className="absolute inset-0 bg-[#E3D5C0]"></div>
            
            {/* SLIDING GOLD PILL */}
            <div
              className={`absolute top-0 bottom-0 w-[60%] bg-[#F3B84F] z-0 ${ANIMATION_CLASSES}
              ${!isGifting ? "shadow-[-12px_0_24px_-4px_rgba(0,0,0,0.15)]" : "shadow-[12px_0_24px_-4px_rgba(0,0,0,0.15)]"}`}
              style={{ right: isGifting ? "40%" : "0%" }}
            />

            {/* BUTTONS */}
            <button onClick={() => handleToggle("GIFTS")} className="relative z-10 h-full w-1/2 flex items-center justify-start pl-4 md:pl-24 group/btn">
              <span className={`text-lg md:text-4xl font-black tracking-widest uppercase transition-colors duration-500 ${isGifting ? "text-black" : "text-[#8B5E3C] group-hover/btn:text-[#3E2723]"}`}>
                Gifts
              </span>
            </button>
            <button onClick={() => handleToggle("SNACKS")} className="relative z-10 h-full w-1/2 flex items-center justify-end pr-4 md:pr-24 group/btn">
              <span className={`text-lg md:text-4xl font-black tracking-widest uppercase transition-colors duration-500 ${!isGifting ? "text-black" : "text-[#8B5E3C] group-hover/btn:text-[#3E2723]"}`}>
                Snacks
              </span>
            </button>
          </div>

          {/* CENTER LOGO */}
          <div 
            className={`absolute top-1/2 -translate-y-1/2 h-20 w-20 md:h-32 md:w-32 rounded-full flex items-center justify-center z-20 translate-x-1/2 ${ANIMATION_CLASSES}`}
            style={{ right: isGifting ? "40%" : "60%" }}
          >
            <div className={`absolute inset-0 rounded-full transition-colors duration-500 ${colors.gold}`}></div>
            <div className="relative h-16 w-16 md:h-28 md:w-28 rounded-full border-[3px] md:border-[6px] border-[#222] bg-black shadow-2xl flex items-center justify-center overflow-hidden">
              <img src="/logo.png" alt="Nutri Tribe Logo" className="object-contain h-full w-full p-1" />
            </div>
          </div>
        </div>

        {/* --- DESKTOP NAV --- */}
        <div className="hidden md:flex relative z-10 items-center justify-between px-8 py-3 mt-4">
          <nav className="flex gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <button
                  key={link.label}
                  onClick={() => router.push(link.href)}
                  className={`
                    relative text-lg font-bold transition-all duration-300 px-3 py-1 z-10 group
                    ${active ? "text-black" : "text-[#F3B84F] hover:text-white hover:scale-105"} 
                  `}
                >
                  {/* Text Label */}
                  <span className="relative z-10">{link.label}</span>

                  {/* Scribbled GOLD Background with Animation (Text is black when active) */}
                  <span className={`
                    absolute inset-0 -z-10 text-[#F3B84F] transform -rotate-1 origin-left
                    transition-transform duration-500 ease-out
                    ${active ? "scale-x-110 opacity-100" : "scale-x-0 opacity-0"}
                  `}>
                        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full fill-current">
                          <path d="M0,35 Q50,40 100,35 L95,5 Q50,0 5,5 Z" />
                        </svg>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className={`flex items-center gap-6 text-[#F3B84F]`}>
            {/* SEARCH */}
            <button 
              aria-label="Search" 
              className={`hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-6 ${isSearchOpen ? "text-white rotate-90" : ""}`}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              {isSearchOpen ? <X size={28} strokeWidth={3} /> : <Search size={28} strokeWidth={3} />}
            </button>

            {/* CART */}
            <button 
                onClick={() => router.push('/cart')} 
                aria-label="Cart" 
                className={`hover:text-white transition-all duration-300 hover:scale-110 hover:-rotate-6 ${isActive('/cart') ? "text-white" : ""}`}
            >
                <ShoppingCart size={28} strokeWidth={3} />
            </button>
            
            {/* PROFILE */}
            <button 
                onClick={() => router.push('/profile')} 
                aria-label="Profile" 
                className={`hover:text-white transition-all duration-300 hover:scale-110 ${isActive('/profile') ? "text-white" : ""}`}
            >
                <User size={28} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* --- MOBILE NAV TOGGLE --- */}
        <div className="md:hidden flex justify-between items-center px-2 py-2 mt-2">
          <button className="text-[#F3B84F] p-1 active:scale-95 transition-transform" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={28} />
          </button>
          <div className="flex gap-4 text-[#F3B84F]">
            <button onClick={() => setIsSearchOpen(!isSearchOpen)}><Search size={24} /></button>
            <button onClick={() => router.push('/cart')}><ShoppingCart size={24} /></button>
          </div>
        </div>

        {/* --- MOBILE MENU OVERLAY --- */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-black/95 flex flex-col p-6 animate-fadeIn">
            <div className="flex justify-end mb-8">
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2 hover:rotate-90 transition-transform duration-300">
                    <X size={32} />
                </button>
            </div>
            <nav className="flex flex-col gap-6 text-center mt-10">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    router.push(link.href);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-2xl font-bold transition-all duration-300 ${isActive(link.href) ? "text-[#F3B84F] scale-110" : "text-white hover:text-[#F3B84F]"}`}
                >
                  {link.label}
                </button>
              ))}
              <div className="border-t border-gray-700 my-4 w-1/2 mx-auto"></div>
              <button onClick={() => router.push('/profile')} className="text-2xl font-bold text-white flex items-center justify-center gap-3 hover:text-[#F3B84F] transition-colors">
                  <User size={24} /> Profile
              </button>
            </nav>
          </div>
        )}
      </div>

      {/* --- POP-DOWN SEARCH BAR --- */}
      <div 
        className={`
          absolute top-full left-0 w-full bg-white text-black shadow-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] border-t border-gray-100
          ${isSearchOpen ? "max-h-32 opacity-100 py-4 translate-y-0" : "max-h-0 opacity-0 py-0 -translate-y-4"}
        `}
      >
        <div className="max-w-4xl mx-auto px-4">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search className="absolute left-4 text-gray-400" size={20} />
            <input 
              ref={searchInputRef}
              type="text" 
              placeholder="Search snacks, gifts, or ingredients..." 
              className="w-full bg-gray-100 rounded-full py-3 pl-12 pr-12 text-lg focus:outline-none focus:ring-2 focus:ring-[#F3B84F] placeholder-gray-400 transition-shadow"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit"
              className="absolute right-3 bg-[#F3B84F] text-black p-1.5 rounded-full hover:bg-[#dca646] transition-all hover:scale-110 active:scale-95"
            >
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </div>

    </header>
  );
};

export default Header;