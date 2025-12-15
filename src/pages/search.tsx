import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

// Mock Data Type
type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
};

// Mock Database (Replace this with your actual API call)
const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Spicy Quinoa Puffs', category: 'Snacks', price: 150, image: 'https://placehold.co/400x400/png' },
  { id: '2', name: 'Roasted Almonds', category: 'Snacks', price: 350, image: 'https://placehold.co/400x400/png' },
  { id: '3', name: 'Premium Gift Hamper', category: 'Gifts', price: 1200, image: 'https://placehold.co/400x400/png' },
  { id: '4', name: 'Millet Cookies', category: 'Snacks', price: 200, image: 'https://placehold.co/400x400/png' },
  { id: '5', name: 'Corporate Wellness Pack', category: 'Corporate', price: 2500, image: 'https://placehold.co/400x400/png' },
  { id: '6', name: 'Dried Figs', category: 'Snacks', price: 450, image: 'https://placehold.co/400x400/png' },
];

const SearchPage = () => {
  const router = useRouter();
  const { q } = router.query; // Get the search term from URL
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (router.isReady && q) {
      setLoading(true);
      
      // Simulate API delay
      setTimeout(() => {
        const searchTerm = (q as string).toLowerCase();
        
        // Filter logic
        const filtered = MOCK_PRODUCTS.filter((item) => 
          item.name.toLowerCase().includes(searchTerm) || 
          item.category.toLowerCase().includes(searchTerm)
        );
        
        setResults(filtered);
        setLoading(false);
      }, 500);
    }
  }, [router.isReady, q]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] pt-8 pb-20"> 
      {/* Note: Header is removed here because your global Layout handles it */}

      <main className="max-w-7xl mx-auto px-4">
        <div className="mb-8 border-b border-gray-200 pb-6">
          <h1 className="text-3xl md:text-5xl font-bold text-[#3E2723] mb-4">
            Search Results
          </h1>
          <p className="text-lg text-gray-600">
            {q ? (
              <>
                Found {results.length} results for <span className="font-bold text-[#F3B84F]">"{q}"</span>
              </>
            ) : (
              "Please enter a search term"
            )}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F3B84F]"></div>
          </div>
        )}

        {/* No Results */}
        {!loading && results.length === 0 && q && (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-400">No items found</h2>
            <p className="text-gray-500 mt-2">Try checking your spelling or use different keywords.</p>
            
            <div className="mt-8 flex justify-center gap-4">
                <Link href="/" className="px-6 py-3 bg-[#3E2723] text-white rounded-full hover:bg-[#5D4037] transition">
                Back to Home
                </Link>
                <Link href="/shop" className="px-6 py-3 border border-[#3E2723] text-[#3E2723] rounded-full hover:bg-gray-50 transition">
                Browse Shop
                </Link>
            </div>
          </div>
        )}

        {/* Results Grid */}
        {!loading && results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((product) => (
              <Link href={`/product/${product.id}`} key={product.id} className="group block">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                  <div className="aspect-square bg-gray-100 relative overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#3E2723]">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-[#3E2723] mb-2 group-hover:text-[#F3B84F] transition-colors">
                      {product.name}
                    </h3>
                    <div className="mt-auto flex justify-between items-center">
                        <p className="text-gray-500 font-medium">₹{product.price}</p>
                        <span className="text-sm font-bold text-[#F3B84F] group-hover:underline">View Details</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SearchPage;