import React from "react";
import { Phone, Mail, MapPin, Linkedin, MessageCircle, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#3E2723] text-white pt-12 md:pt-16 pb-8 overflow-hidden border-t border-[#5D4037]">
      {/* Background Overlay Image */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: "url('/footer-bg.jpg')" }} 
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          
          {/* Column 1: Logo & Badge */}
          <div className="flex flex-col items-start space-y-6">
            <div className="flex items-center gap-4">
               <div className="relative h-16 w-16 md:h-20 md:w-20 rounded-full border-2 border-[#F3B84F] bg-black overflow-hidden shadow-lg flex-shrink-0">
                  <img src="/logo.png" alt="Nutri Tribe Logo" className="object-contain h-full w-full p-1" />
               </div>
               <div className="bg-[#F3B84F] text-[#3E2723] px-3 py-1 md:px-4 rounded-r-full font-bold text-xs md:text-sm tracking-wide shadow-md -ml-6 pl-8 pr-6 whitespace-nowrap">
                 Snack Bold Live Rooted
               </div>
            </div>
            
            <div className="pt-4">
               <h4 className="text-lg font-bold mb-4 text-[#F3B84F]">Social:</h4>
               <div className="flex gap-4">
                 <a href="#" className="bg-[#0077b5] p-2 rounded-full hover:scale-110 transition-transform"><Linkedin size={20} fill="white" strokeWidth={0} /></a>
                 <a href="#" className="bg-[#FFFC00] p-2 rounded-full hover:scale-110 transition-transform text-black"><div className="w-5 h-5 flex items-center justify-center font-bold">👻</div></a>
                 <a href="#" className="bg-[#25D366] p-2 rounded-full hover:scale-110 transition-transform"><MessageCircle size={20} fill="white" strokeWidth={0} /></a>
                 <a href="#" className="bg-gradient-to-tr from-[#f09433] via-[#bc1888] to-[#cc2366] p-2 rounded-full hover:scale-110 transition-transform"><Instagram size={20} strokeWidth={2} /></a>
               </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 md:mb-6 text-white tracking-wide">Quick Links</h3>
            <ul className="space-y-2 md:space-y-3 text-gray-300 font-medium text-sm md:text-base">
              {['Home', 'About Us', 'Contact Us', 'Terms & Condition', 'Privacy Policy', 'Shipping & Delivery Policy', 'Return & Refund Policy'].map((item) => (
                <li key={item}><a href="#" className="hover:text-[#F3B84F] transition-colors tracking-wide">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 3: About Text */}
          <div className="hidden md:block">
            <h3 className="text-xl font-bold mb-4 md:mb-6 text-white tracking-wide">About</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Nutri Tribe is a health-focused snack brand committed to delivering premium-quality flavoured and raw makhana. Sourced naturally and crafted with care, Nutri Tribe offers nutritious, tasty, and guilt-free snacking options that support a healthy lifestyle.
            </p>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 md:mb-6 text-white tracking-wide">Contact us</h3>
            <ul className="space-y-4 md:space-y-5 text-gray-300 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="text-[#F3B84F] mt-1 flex-shrink-0" size={18} />
                <span className="leading-relaxed"><strong className="text-white">Phone:</strong> +91 8838000186</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-[#F3B84F] mt-1 flex-shrink-0" size={18} />
                <span className="leading-relaxed"><strong className="text-white">Email:</strong> info@originstribe.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-[#F3B84F] mt-1 flex-shrink-0" size={18} />
                <span className="leading-relaxed"><strong className="text-white">Address:</strong> C-wing, Devapragasam Trade Centre, Poonamallee High Rd, Mulakalacheru, Vishwas Nagar, Venkateswara NAgar, Maduravoyal, Chennai, Tamil Nadu 600095, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-[#5D4037] pt-8 text-center text-gray-400 text-xs tracking-wide">
          © 2025 Nutri Tribe All Rights Reserved. | Designed by Om Kumar Thakur & Team
        </div>
      </div>
    </footer>
  );
};

export default Footer;