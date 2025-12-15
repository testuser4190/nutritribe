import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router"; // 1. Import useRouter
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Loader2 } from "lucide-react"; // Added Loader2

// --- Types ---
type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
};

// --- Mock Data ---
const INITIAL_CART: CartItem[] = [
  {
    id: "1",
    name: "Spicy Quinoa Puffs",
    price: 150,
    quantity: 2,
    image: "https://placehold.co/150x150/png?text=Snack",
    category: "Snacks",
  },
  {
    id: "2",
    name: "Premium Gift Hamper",
    price: 1200,
    quantity: 1,
    image: "https://placehold.co/150x150/png?text=Gift",
    category: "Gifting",
  },
];

const CartPage = () => {
  const router = useRouter(); // 2. Initialize Router
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [subtotal, setSubtotal] = useState(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false); // 3. Loading State

  // Calculate Totals whenever cart changes
  useEffect(() => {
    const newSubtotal = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setSubtotal(newSubtotal);
  }, [cartItems]);

  const updateQuantity = (id: string, change: number) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // 4. Handle Checkout Logic
  const handleCheckout = () => {
    setIsCheckingOut(true);
    
    // Simulate API processing delay (e.g. creating order ID)
    setTimeout(() => {
      setIsCheckingOut(false);
      // Redirect to the Order Confirmed page
      router.push('/order-confirmed'); 
    }, 2000);
  };

  const SHIPPING_COST = subtotal > 500 ? 0 : 50; // Free shipping over 500

  // --- EMPTY STATE ---
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center px-4">
        <div className="bg-white p-12 rounded-2xl shadow-sm text-center max-w-md w-full border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
            <ShoppingBag size={40} />
          </div>
          <h2 className="text-2xl font-bold text-[#3E2723] mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mb-8">
            Looks like you haven't added any healthy treats yet.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 w-full py-4 bg-[#3E2723] text-white rounded-xl font-bold hover:bg-[#5D4037] transition-all"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  // --- MAIN CART UI ---
  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-[#3E2723] mb-8">
          Shopping Cart ({cartItems.length})
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* LEFT: Cart Items List */}
          <div className="flex-1 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-6 items-center transition-all hover:shadow-md"
              >
                {/* Product Image */}
                <div className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#F3B84F] uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#3E2723]">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 font-medium">₹{item.price}</p>
                  </div>

                  {/* Controls Wrapper */}
                  <div className="flex items-center justify-between sm:gap-8 w-full sm:w-auto mt-2 sm:mt-0">
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-200">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 hover:bg-white rounded-md transition-colors text-gray-600 hover:text-red-500 disabled:opacity-50"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-bold text-[#3E2723]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 hover:bg-white rounded-md transition-colors text-gray-600 hover:text-green-600"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Total Price & Delete */}
                    <div className="flex items-center gap-6">
                      <p className="text-lg font-bold text-[#3E2723] w-20 text-right">
                        ₹{item.price * item.quantity}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        aria-label="Remove item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:w-[400px] flex-shrink-0">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg sticky top-24">
              <h2 className="text-xl font-bold text-[#3E2723] mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {SHIPPING_COST === 0 ? (
                    <span className="text-green-600 font-bold">Free</span>
                  ) : (
                    <span>₹{SHIPPING_COST}</span>
                  )}
                </div>
                {/* Visual Separator */}
                <div className="border-t border-dashed border-gray-200 my-2"></div>
                <div className="flex justify-between text-xl font-bold text-[#3E2723]">
                  <span>Total</span>
                  <span>₹{subtotal + SHIPPING_COST}</span>
                </div>
              </div>

              {/* Free Shipping Progress Bar */}
              {subtotal < 500 && (
                <div className="mb-6 bg-[#FFF8E1] p-3 rounded-lg border border-[#F3B84F]/30">
                  <p className="text-sm text-[#8B5E3C] text-center mb-2">
                    Add <span className="font-bold">₹{500 - subtotal}</span> more for free shipping!
                  </p>
                  <div className="w-full bg-[#E3D5C0] rounded-full h-2">
                    <div 
                        className="bg-[#F3B84F] h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${(subtotal / 500) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* 5. Checkout Button with Loading State */}
              <button 
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-4 bg-[#3E2723] text-white rounded-xl font-bold text-lg hover:bg-[#5D4037] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#3E2723]/20 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isCheckingOut ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Processing...
                  </>
                ) : (
                  <>
                    Proceed to Checkout
                    <ArrowRight size={20} />
                  </>
                )}
              </button>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-400">
                <span>Secure Checkout with Razorpay</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;