import React, { useState } from "react";
import { User, Package, MapPin, LogOut, Camera, ChevronRight } from "lucide-react";

// --- Mock Data ---
const MOCK_ORDERS = [
  { id: "#NT-89023", date: "Dec 09, 2025", status: "Processing", total: 1400, items: 3 },
  { id: "#NT-88100", date: "Nov 22, 2025", status: "Delivered", total: 850, items: 2 },
  { id: "#NT-87554", date: "Oct 15, 2025", status: "Delivered", total: 2200, items: 5 },
];

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState<"INFO" | "ORDERS" | "ADDRESS">("INFO");

  const tabClass = (tabName: string) =>
    `flex items-center gap-3 w-full px-6 py-4 rounded-xl transition-all font-medium ${
      activeTab === tabName
        ? "bg-[#3E2723] text-white shadow-md"
        : "text-gray-600 hover:bg-[#F3B84F]/10 hover:text-[#3E2723]"
    }`;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-green-100 text-green-700";
      case "Processing": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-[#3E2723] mb-8">My Account</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* --- SIDEBAR --- */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* User Snippet */}
              <div className="p-8 text-center border-b border-gray-100">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="w-full h-full bg-[#F3B84F] rounded-full flex items-center justify-center text-3xl font-bold text-[#3E2723]">
                    RS
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 bg-[#3E2723] text-white rounded-full hover:bg-[#5D4037]">
                    <Camera size={16} />
                  </button>
                </div>
                <h2 className="text-xl font-bold text-[#3E2723]">Rahul Sharma</h2>
                <p className="text-gray-500 text-sm">rahul.sharma@example.com</p>
              </div>

              {/* Navigation */}
              <nav className="p-4 space-y-2">
                <button onClick={() => setActiveTab("INFO")} className={tabClass("INFO")}>
                  <User size={20} /> Personal Info
                </button>
                <button onClick={() => setActiveTab("ORDERS")} className={tabClass("ORDERS")}>
                  <Package size={20} /> My Orders
                </button>
                <button onClick={() => setActiveTab("ADDRESS")} className={tabClass("ADDRESS")}>
                  <MapPin size={20} /> Addresses
                </button>
                <div className="border-t border-gray-100 my-2 pt-2">
                  <button className="flex items-center gap-3 w-full px-6 py-4 rounded-xl text-red-500 hover:bg-red-50 font-medium transition-all">
                    <LogOut size={20} /> Sign Out
                  </button>
                </div>
              </nav>
            </div>
          </div>

          {/* --- MAIN CONTENT AREA --- */}
          <div className="flex-1">
            
            {/* 1. PERSONAL INFO TAB */}
            {activeTab === "INFO" && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-fadeIn">
                <h2 className="text-2xl font-bold text-[#3E2723] mb-6">Personal Information</h2>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" defaultValue="Rahul" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-[#F3B84F]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" defaultValue="Sharma" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-[#F3B84F]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" defaultValue="rahul.sharma@example.com" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-[#F3B84F]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" defaultValue="+91 98765 43210" className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-[#F3B84F]" />
                  </div>
                  <div className="md:col-span-2 mt-4">
                    <button className="px-8 py-3 bg-[#3E2723] text-white rounded-xl font-bold hover:bg-[#5D4037] transition-all">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2. ORDERS TAB */}
            {activeTab === "ORDERS" && (
              <div className="space-y-4 animate-fadeIn">
                 <h2 className="text-2xl font-bold text-[#3E2723] mb-6">Order History</h2>
                {MOCK_ORDERS.map((order) => (
                  <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="p-3 bg-[#F3B84F]/20 text-[#3E2723] rounded-full">
                        <Package size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#3E2723]">{order.id}</h3>
                        <p className="text-sm text-gray-500">{order.date} • {order.items} items</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                      <p className="font-bold text-[#3E2723]">₹{order.total}</p>
                      <button className="p-2 text-gray-400 hover:text-[#F3B84F]">
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. ADDRESS TAB */}
            {activeTab === "ADDRESS" && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-fadeIn">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-[#3E2723]">Saved Addresses</h2>
                    <button className="text-sm font-bold text-[#F3B84F] hover:underline">+ Add New</button>
                </div>
                
                <div className="border border-[#F3B84F] bg-[#FFF8E1] p-4 rounded-xl relative mb-4">
                    <div className="absolute top-4 right-4 bg-[#3E2723] text-white text-xs px-2 py-1 rounded">Default</div>
                    <h3 className="font-bold text-[#3E2723] mb-1">Home</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        42, Green Avenue, Indiranagar,<br/>
                        Bangalore, Karnataka - 560038<br/>
                        Phone: +91 98765 43210
                    </p>
                    <div className="mt-4 flex gap-4">
                        <button className="text-sm font-bold text-gray-500 hover:text-[#3E2723]">Edit</button>
                        <button className="text-sm font-bold text-red-500 hover:text-red-700">Delete</button>
                    </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;