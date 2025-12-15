import React from "react";
import Link from "next/link";
import { CheckCircle, Package, MapPin, Calendar, ArrowRight, Printer } from "lucide-react";

const OrderConfirmedPage = () => {
  // Mock Order Data
  const ORDER_DETAILS = {
    id: "#NT-89023",
    date: "Dec 09, 2025",
    total: 1400,
    paymentMethod: "UPI / Razorpay",
    estimatedDelivery: "Dec 12, 2025",
    items: [
      { name: "Spicy Quinoa Puffs", qty: 2, price: 300, image: "https://placehold.co/100x100/png?text=Snack" },
      { name: "Premium Gift Hamper", qty: 1, price: 1100, image: "https://placehold.co/100x100/png?text=Gift" },
    ],
    address: {
      name: "Rahul Sharma",
      street: "42, Green Avenue, Indiranagar",
      city: "Bangalore, Karnataka - 560038",
      phone: "+91 98765 43210"
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* --- SUCCESS HEADER --- */}
        <div className="text-center mb-12">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6 animate-bounce-slow">
            <CheckCircle className="h-12 w-12 text-green-600" strokeWidth={3} />
          </div>
          <h1 className="text-4xl font-bold text-[#3E2723] mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-500 text-lg">
            Thank you for choosing Nutri Tribe. Your healthy treats are on the way.
          </p>
          <div className="mt-4 inline-block bg-white px-6 py-2 rounded-full border border-[#F3B84F]/30 shadow-sm">
            <span className="text-gray-500 mr-2">Order ID:</span>
            <span className="font-bold text-[#3E2723]">{ORDER_DETAILS.id}</span>
          </div>
        </div>

        {/* --- ORDER TRACKER CARD --- */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="p-6 sm:p-8 bg-[#3E2723] text-white flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-lg">
                    <Package size={28} />
                </div>
                <div>
                    <p className="text-white/70 text-sm">Estimated Delivery</p>
                    <p className="font-bold text-lg">{ORDER_DETAILS.estimatedDelivery}</p>
                </div>
            </div>
            <button className="bg-[#F3B84F] text-[#3E2723] px-6 py-2.5 rounded-full font-bold text-sm hover:bg-white transition-colors">
                Track Order
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {/* ITEMS LIST */}
            <h3 className="text-lg font-bold text-[#3E2723] mb-4">Items Ordered</h3>
            <div className="space-y-4 mb-8">
              {ORDER_DETAILS.items.map((item, index) => (
                <div key={index} className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-gray-50" />
                  <div className="flex-1">
                    <h4 className="font-bold text-[#3E2723]">{item.name}</h4>
                    <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                  </div>
                  <p className="font-bold text-[#3E2723]">₹{item.price}</p>
                </div>
              ))}
            </div>

            {/* DETAILS GRID */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Shipping Address */}
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <MapPin size={16} /> Shipping Address
                </h3>
                <div className="text-[#3E2723]">
                    <p className="font-bold">{ORDER_DETAILS.address.name}</p>
                    <p>{ORDER_DETAILS.address.street}</p>
                    <p>{ORDER_DETAILS.address.city}</p>
                    <p className="mt-2 text-sm text-gray-500">{ORDER_DETAILS.address.phone}</p>
                </div>
              </div>

              {/* Payment Summary */}
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Calendar size={16} /> Payment Details
                </h3>
                <div className="space-y-2">
                    <div className="flex justify-between text-gray-600">
                        <span>Payment Method</span>
                        <span className="font-medium text-[#3E2723]">{ORDER_DETAILS.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Total Paid</span>
                        <span className="font-bold text-green-600 text-lg">₹{ORDER_DETAILS.total}</span>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- FOOTER ACTIONS --- */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
                href="/shop" 
                className="w-full sm:w-auto px-8 py-4 bg-[#3E2723] text-white rounded-xl font-bold hover:bg-[#5D4037] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#3E2723]/20"
            >
                Continue Shopping <ArrowRight size={20} />
            </Link>
            
            <button 
                onClick={() => window.print()} 
                className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
                <Printer size={20} /> Print Receipt
            </button>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirmedPage;