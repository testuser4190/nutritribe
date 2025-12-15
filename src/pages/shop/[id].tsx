import React, { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Link from "next/link";
import { 
  ShoppingCart, Star, Minus, Plus, Heart, 
  ArrowLeft, Truck, ShieldCheck, Leaf 
} from "lucide-react";

// REMOVED Header and Footer imports to avoid duplication

// --- TYPES ---
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  ingredients: string;
  nutrition: { label: string; value: string }[];
}

// --- MOCK DATA ---
const ALL_PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "Sea Salt & Pepper", 
    category: "Roasted", 
    price: 200, 
    image: "/products/mak-salt-pepper.png", 
    rating: 4.5, 
    reviews: 128,
    description: "A classic combination of freshly crushed black pepper and sea salt. Roasted to perfection, this snack is light on the tummy and heavy on flavor. Perfect for your tea-time cravings.",
    ingredients: "Fox Nuts (Makhana), Olive Oil, Sea Salt, Black Pepper, Natural Antioxidants.",
    nutrition: [
      { label: "Energy", value: "480 kcal" },
      { label: "Protein", value: "9g" },
      { label: "Carbs", value: "68g" },
      { label: "Fat", value: "18g" },
    ]
  },
  { 
    id: 2, 
    name: "Spicy Peri Peri", 
    category: "Roasted", 
    price: 200, 
    image: "/products/mak-peri-peri.png", 
    rating: 4.9, 
    reviews: 245,
    description: "Turn up the heat with our Peri Peri Makhana. A fiery blend of African Bird's Eye Chili and distinct spices that will wake up your taste buds instantly.",
    ingredients: "Fox Nuts (Makhana), Rice Bran Oil, Peri Peri Spice Mix (Chili, Garlic, Oregano), Salt.",
    nutrition: [
      { label: "Energy", value: "495 kcal" },
      { label: "Protein", value: "8.5g" },
      { label: "Carbs", value: "65g" },
      { label: "Fat", value: "20g" },
    ]
  },
  { 
    id: 3, 
    name: "Cream & Onion", 
    category: "Roasted", 
    price: 200, 
    image: "/products/mak-cream-onion.png", 
    rating: 4.6, 
    reviews: 89,
    description: "The smooth, savory taste of sour cream mixed with sweet onion herbs. It's the guilt-free version of your favorite potato chip flavor.",
    ingredients: "Fox Nuts (Makhana), Vegan Cream Powder, Onion Powder, Parsley, Salt, Edible Oil.",
    nutrition: [
      { label: "Energy", value: "510 kcal" },
      { label: "Protein", value: "8g" },
      { label: "Carbs", value: "70g" },
      { label: "Fat", value: "21g" },
    ]
  },
  { 
    id: 4, 
    name: "Tangy Tomato", 
    category: "Roasted", 
    price: 200, 
    image: "/products/mak-tomato.png", 
    rating: 4.4, 
    reviews: 65,
    description: "A tangy twist of ripe tomatoes and aromatic spices.",
    ingredients: "Fox Nuts, Tomato Powder, Spices.",
    nutrition: [{ label: "Energy", value: "450 kcal" }]
  },
  { 
    id: 5, 
    name: "Raw Makhana", 
    category: "Raw", 
    price: 450, 
    image: "/products/mak-raw.png", 
    rating: 5.0, 
    reviews: 12,
    description: "Premium quality raw lotus seeds. Perfect for cooking or roasting at home.",
    ingredients: "100% Raw Fox Nuts.",
    nutrition: [{ label: "Energy", value: "350 kcal" }]
  },
  { 
    id: 6, 
    name: "Premium Gift Box", 
    category: "Gifts", 
    price: 999, 
    image: "/products/gift-box.png", 
    rating: 4.9, 
    reviews: 40,
    description: "The perfect gift of health. Contains an assortment of our best sellers.",
    ingredients: "Assorted Packs.",
    nutrition: [{ label: "Energy", value: "Mixed" }]
  },
  { 
    id: 7, 
    name: "Mint & Lime", 
    category: "Roasted", 
    price: 200, 
    image: "/products/mak-mint.png", 
    rating: 4.3, 
    reviews: 30,
    description: "Refreshing mint with a zesty lime kick.",
    ingredients: "Fox Nuts, Mint Powder, Lime Extract.",
    nutrition: [{ label: "Energy", value: "460 kcal" }]
  },
  { 
    id: 8, 
    name: "Jaggery Coat", 
    category: "Sweet", 
    price: 220, 
    image: "/products/mak-jaggery.png", 
    rating: 4.8, 
    reviews: 150,
    description: "Sweet tooth satisfaction without the guilt. Coated in organic jaggery.",
    ingredients: "Fox Nuts, Organic Jaggery, Sesame Seeds.",
    nutrition: [{ label: "Energy", value: "520 kcal" }]
  },
];

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("desc"); // desc, ingredients, nutrition
  const [selectedWeight, setSelectedWeight] = useState("90g");

  useEffect(() => {
    if (id) {
      // Find product by ID from the URL
      const found = ALL_PRODUCTS.find(p => p.id === Number(id));
      // Fallback to first product if not found (for demo)
      setProduct(found || ALL_PRODUCTS[0]);
    }
  }, [id]);

  if (!product) return <div className="min-h-screen bg-[#FFF8E7] flex items-center justify-center">Loading...</div>;

  return (
    <>
      <Head>
        <title>{product.name} | Nutri Tribe Shop</title>
      </Head>

      {/* Header removed from here */}

      <div className="min-h-screen bg-[#FFF8E7] font-sans text-[#3E2723] pt-24 pb-12">
        
        {/* BREADCRUMBS */}
        <div className="max-w-7xl mx-auto px-4 mb-8">
            <Link href="/shop" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-[#5D3A2A] hover:text-[#F3B84F] transition-colors">
                <ArrowLeft size={16} className="mr-2" /> Back to Shop
            </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            
            {/* LEFT COLUMN: IMAGE */}
            <div className="relative">
                <div className="bg-white rounded-[3rem] shadow-xl border border-[#F3B84F]/20 p-12 h-[500px] flex items-center justify-center overflow-hidden relative group">
                    {/* Background blob */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#F3B84F]/10 rounded-full blur-3xl"></div>
                    
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-contain drop-shadow-2xl z-10 hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                            const target = e.currentTarget;
                            target.onerror = null; 
                            target.src = "https://placehold.co/500x500/FFF/3E2723?text=Nutri+Tribe"; 
                        }}
                    />
                    
                    <button className="absolute top-6 right-6 p-3 bg-[#FFF8E7] rounded-full text-[#3E2723] hover:text-red-500 shadow-md transition-colors z-20">
                        <Heart size={24} />
                    </button>
                </div>
                
                {/* Thumbnails (Visual only for now) */}
                <div className="flex gap-4 mt-6 justify-center">
                    {[1,2,3].map((i) => (
                        <div key={i} className={`w-20 h-20 rounded-xl bg-white border-2 flex items-center justify-center p-2 cursor-pointer ${i === 1 ? 'border-[#F3B84F]' : 'border-transparent hover:border-[#F3B84F]/50'}`}>
                            <img src={product.image} className="w-full h-full object-contain" />
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT COLUMN: DETAILS */}
            <div className="flex flex-col">
                <span className="text-[#F3B84F] font-bold uppercase tracking-widest text-sm mb-2">{product.category} Snack</span>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#3E2723] mb-4 leading-tight">{product.name}</h1>
                
                <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center text-[#F3B84F]">
                        {[1,2,3,4,5].map(star => (
                            <Star key={star} size={20} fill={star <= Math.round(product.rating) ? "currentColor" : "none"} />
                        ))}
                    </div>
                    <span className="text-[#5D3A2A] text-sm font-medium">({product.reviews} Customer Reviews)</span>
                </div>

                <div className="text-3xl font-bold text-[#3E2723] mb-8">
                    ₹{product.price} <span className="text-lg text-[#5D3A2A]/50 font-normal line-through ml-2">₹{product.price + 50}</span>
                </div>

                {/* Weight Selector */}
                <div className="mb-8">
                    <span className="block text-sm font-bold uppercase tracking-wide mb-3">Select Pack Size</span>
                    <div className="flex gap-4">
                        {['90g', '200g', 'Pack of 3'].map((weight) => (
                            <button 
                                key={weight}
                                onClick={() => setSelectedWeight(weight)}
                                className={`px-6 py-2 rounded-full border-2 font-bold transition-all ${
                                    selectedWeight === weight 
                                    ? 'border-[#3E2723] bg-[#3E2723] text-[#F3B84F]' 
                                    : 'border-[#3E2723]/20 text-[#5D3A2A] hover:border-[#3E2723]'
                                }`}
                            >
                                {weight}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 mb-10 border-b border-[#3E2723]/10 pb-10">
                    {/* Quantity */}
                    <div className="flex items-center bg-white rounded-full px-4 py-3 border border-[#3E2723]/20 w-max">
                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-[#3E2723] hover:text-[#F3B84F]"><Minus size={20}/></button>
                        <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                        <button onClick={() => setQuantity(quantity + 1)} className="text-[#3E2723] hover:text-[#F3B84F]"><Plus size={20}/></button>
                    </div>

                    {/* Add to Cart */}
                    <button className="flex-1 bg-[#F3B84F] text-[#3E2723] font-bold text-lg px-8 py-3 rounded-full hover:bg-[#3E2723] hover:text-[#F3B84F] transition-all flex items-center justify-center gap-2 shadow-lg">
                        <ShoppingCart size={20} /> Add to Cart
                    </button>
                </div>

                {/* Key Benefits Icons */}
                <div className="grid grid-cols-3 gap-4 mb-10 text-center">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-[#F3B84F]/20 rounded-full flex items-center justify-center text-[#3E2723] mb-2"><Leaf size={24}/></div>
                        <span className="text-xs font-bold uppercase">100% Natural</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-[#F3B84F]/20 rounded-full flex items-center justify-center text-[#3E2723] mb-2"><ShieldCheck size={24}/></div>
                        <span className="text-xs font-bold uppercase">Gluten Free</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-[#F3B84F]/20 rounded-full flex items-center justify-center text-[#3E2723] mb-2"><Truck size={24}/></div>
                        <span className="text-xs font-bold uppercase">Fast Delivery</span>
                    </div>
                </div>

            </div>
        </div>

        {/* TABS SECTION (Description/Nutrition) */}
        <div className="max-w-4xl mx-auto px-4 mt-16 mb-24">
            <div className="flex justify-center gap-8 mb-8 border-b border-[#3E2723]/10">
                {['desc', 'ingredients', 'nutrition'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-4 text-lg font-bold uppercase tracking-widest transition-all ${
                            activeTab === tab 
                            ? 'text-[#3E2723] border-b-4 border-[#F3B84F]' 
                            : 'text-[#5D3A2A]/50 hover:text-[#3E2723]'
                        }`}
                    >
                        {tab === 'desc' ? 'Description' : tab}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm text-[#5D3A2A] leading-relaxed">
                {activeTab === 'desc' && (
                    <div className="animate-fade-in">
                        <h3 className="font-serif text-2xl text-[#3E2723] mb-4 font-bold">Flavor Profile</h3>
                        <p>{product.description}</p>
                        <p className="mt-4">Our Makhana is sourced directly from the ponds of Mithila, ensuring you get the largest, fluffiest pops. Roasted slowly to retain the crunch without the excess oil.</p>
                    </div>
                )}
                {activeTab === 'ingredients' && (
                    <div className="animate-fade-in">
                        <h3 className="font-serif text-2xl text-[#3E2723] mb-4 font-bold">What's Inside?</h3>
                        <p>{product.ingredients}</p>
                        <div className="mt-4 p-4 bg-[#FFF8E7] rounded-lg border border-[#F3B84F]/20 inline-block">
                            <span className="font-bold text-[#3E2723]">Allergen Info:</span> Processed in a facility that also handles nuts and seeds.
                        </div>
                    </div>
                )}
                {activeTab === 'nutrition' && (
                    <div className="animate-fade-in w-full max-w-md mx-auto">
                        <h3 className="font-serif text-2xl text-[#3E2723] mb-6 font-bold text-center">Nutritional Facts (Per 100g)</h3>
                        <div className="border-2 border-[#3E2723] rounded-lg overflow-hidden">
                            {product.nutrition.map((item, idx) => (
                                <div key={idx} className={`flex justify-between p-3 ${idx !== product.nutrition.length -1 ? 'border-b border-[#3E2723]/20' : ''}`}>
                                    <span className="font-bold">{item.label}</span>
                                    <span>{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* RELATED PRODUCTS */}
        <div className="bg-[#5D3A2A] py-16">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-serif font-bold text-[#F3B84F] mb-12">You Might Also Like</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {ALL_PRODUCTS.filter(p => p.id !== product.id).slice(0, 3).map((p) => (
                        <Link href={`/shop/${p.id}`} key={p.id} className="group bg-[#FFF8E7] rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300">
                            <div className="h-48 flex items-center justify-center mb-4">
                                <img 
                                    src={p.image} 
                                    className="h-40 object-contain group-hover:scale-110 transition-transform" 
                                    onError={(e) => {
                                        const target = e.currentTarget;
                                        target.onerror = null; 
                                        target.src = "https://placehold.co/300x300/E3D5C0/5D3A2A?text=Nutri+Tribe"; 
                                    }}
                                />
                            </div>
                            <h3 className="font-bold text-xl text-[#3E2723]">{p.name}</h3>
                            <span className="text-[#5D3A2A] block mb-4">{p.category}</span>
                            <span className="font-bold text-[#3E2723] text-lg">₹{p.price}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>

      </div>

      {/* Footer removed from here */}
    </>
  );
}