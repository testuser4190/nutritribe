import React from "react";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      
      {/* --- HERO SECTION --- */}
      <div className="bg-[#3E2723] text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            {/* Abstract Background Pattern */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full"><path d="M0 100 C 20 0 50 0 100 100 Z" fill="#F3B84F" /></svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Have a question about our snacks or corporate gifting? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 -mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* --- LEFT COLUMN: FORM --- */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-[#3E2723] mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                  <input type="text" placeholder="John" className="w-full p-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-[#F3B84F] transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full p-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-[#F3B84F] transition-all" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full p-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-[#F3B84F] transition-all" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                <select className="w-full p-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-[#F3B84F] transition-all text-gray-600">
                    <option>General Inquiry</option>
                    <option>Corporate Gifting</option>
                    <option>Order Support</option>
                    <option>Partnership</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea rows={5} placeholder="How can we help you today?" className="w-full p-4 bg-gray-50 rounded-xl border-0 focus:ring-2 focus:ring-[#F3B84F] transition-all"></textarea>
              </div>

              <button className="w-full py-4 bg-[#3E2723] text-white rounded-xl font-bold text-lg hover:bg-[#5D4037] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#3E2723]/20">
                Send Message <Send size={20} />
              </button>
            </form>
          </div>

          {/* --- RIGHT COLUMN: INFO & MAP --- */}
          <div className="space-y-8">
            
            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-[#F3B84F]/20 text-[#3E2723] rounded-full flex items-center justify-center mb-4">
                        <Phone size={24} />
                    </div>
                    <h3 className="font-bold text-[#3E2723] mb-1">Phone</h3>
                    <p className="text-gray-500">+91 98765 43210</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-[#F3B84F]/20 text-[#3E2723] rounded-full flex items-center justify-center mb-4">
                        <Mail size={24} />
                    </div>
                    <h3 className="font-bold text-[#3E2723] mb-1">Email</h3>
                    <p className="text-gray-500">hello@nutritribe.com</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform sm:col-span-2">
                    <div className="w-12 h-12 bg-[#F3B84F]/20 text-[#3E2723] rounded-full flex items-center justify-center mb-4">
                        <MapPin size={24} />
                    </div>
                    <h3 className="font-bold text-[#3E2723] mb-1">Headquarters</h3>
                    <p className="text-gray-500">123, Wellness Boulevard, Khar West, Mumbai, Maharashtra 400052</p>
                </div>
            </div>

            {/* --- MAP SECTION --- */}
            <div className="bg-white p-2 rounded-3xl shadow-lg border border-gray-100 h-80 relative overflow-hidden group">
                {/* Google Maps Embed Iframe. 
                   To change location: Go to Google Maps -> Share -> Embed a map -> Copy HTML src 
                */}
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.456676342628!2d72.83350337497645!3d19.04364128215426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c93e433a0425%3A0x627d7f573c73b0a7!2sKhar%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714567890123!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, borderRadius: '1rem' }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Nutri Tribe Location"
                    className="filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                ></iframe>
            </div>

            {/* Operational Hours */}
            <div className="bg-[#3E2723] text-white p-6 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Clock size={24} className="text-[#F3B84F]" />
                    <div>
                        <h4 className="font-bold">Operational Hours</h4>
                        <p className="text-white/70 text-sm">Mon - Fri: 9:00 AM - 7:00 PM</p>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;