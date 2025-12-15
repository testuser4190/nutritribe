import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Share2, Facebook, Twitter, Linkedin } from "lucide-react";

// --- MOCK DATABASE (In a real app, this comes from an API) ---
// We expanded this to include the full 'content' for the article.
const ALL_POSTS = [
  {
    id: 1,
    title: "Why Makhana is the Ultimate Healthy Snack?",
    date: "Dec 08, 2025",
    readTime: "5 min read",
    category: "Nutrition",
    image: "/images/blog/bowl-raw.png",
    content: `
      <p class="mb-6">Makhana, also known as Fox Nuts or Lotus Seeds, has been a staple in Indian households for centuries. Often reserved for fasting (vrat), this humble ingredient has recently taken the global superfood market by storm. But what exactly makes it so special?</p>
      
      <h3 class="text-2xl font-serif font-bold text-[#3E2723] mb-4">A Nutritional Powerhouse</h3>
      <p class="mb-6">Unlike fried potato chips or sugary snacks, Makhana is naturally low in cholesterol, saturated fat, and sodium. It is an excellent source of protein, carbohydrates, fiber, magnesium, potassium, phosphorus, iron, and zinc. High fiber and low calories make it an excellent snack for weight loss.</p>

      <blockquote class="border-l-4 border-[#F3B84F] pl-4 italic text-[#5D3A2A] mb-6">
        "Makhana is the bridge between ancient wisdom and modern nutrition. It's the snack your body thanks you for."
      </blockquote>

      <h3 class="text-2xl font-serif font-bold text-[#3E2723] mb-4">Anti-Aging Properties</h3>
      <p class="mb-6">Makhana is rich in antioxidants, specifically kaempferol, which helps fight inflammation and oxidative stress. Regular consumption can help slow down the aging process and keep your skin glowing.</p>

      <h3 class="text-2xl font-serif font-bold text-[#3E2723] mb-4">How to Integrate it into Your Diet</h3>
      <p class="mb-6">While plain roasted Makhana is delicious, Nutri Tribe offers a variety of flavors like Peri Peri, Cream & Onion, and Sea Salt to keep your palette excited. It's the perfect 4 PM snack to beat the slump without the guilt.</p>
    `
  },
  {
    id: 2,
    title: "5 Easy Makhana Snack Recipes You Can Make in 10 Minutes",
    date: "Dec 01, 2025",
    readTime: "8 min read",
    category: "Recipes",
    image: "/images/blog/bowl-orange.png",
    content: `
      <p class="mb-6">Think Makhana is just for plain roasting? Think again. Here are 5 ways to spice up your snack game.</p>
      <h3 class="text-2xl font-serif font-bold text-[#3E2723] mb-4">1. Caramelized Makhana</h3>
      <p class="mb-6">Melt jaggery with a spoon of ghee, toss in the roasted makhana, and sprinkle some sesame seeds. A perfect sweet treat!</p>
      <h3 class="text-2xl font-serif font-bold text-[#3E2723] mb-4">2. Masala Makhana Chaat</h3>
      <p class="mb-6">Mix roasted makhana with chopped onions, tomatoes, coriander, green chilies, and a dash of lemon juice. It's bhel puri, but healthier.</p>
    `
  },
  {
    id: 3,
    title: "Behind the Tribe: How Nutri Tribe Sources Premium Makhana",
    date: "Nov 20, 2025",
    readTime: "6 min read",
    category: "Sourcing",
    image: "/images/blog/woman-working.png",
    content: `<p>Coming soon...</p>`
  },
  {
    id: 4,
    title: "Weight Loss Friendly: How Makhana Helps Reduce Cravings",
    date: "Nov 15, 2025",
    readTime: "4 min read",
    category: "Wellness",
    image: "/images/blog/bowl-green.png",
    content: `<p>Coming soon...</p>`
  }
];

export default function BlogPost() {
  const router = useRouter();
  const { id } = router.query;
  const [post, setPost] = useState<any>(null);

  // Find the post when ID is available
  useEffect(() => {
    if (id) {
      // In a real app, this would be an API call: fetch(/api/posts/${id})
      const foundPost = ALL_POSTS.find((p) => p.id === Number(id));
      setPost(foundPost);
    }
  }, [id]);

  if (!post && !id) return <div className="min-h-screen bg-[#FFF8E7]"></div>; // Loading state
  if (!post && id) return (
    <div className="min-h-screen bg-[#FFF8E7] flex flex-col items-center justify-center text-[#3E2723]">
        <h1 className="text-4xl font-serif font-bold mb-4">Post Not Found</h1>
        <Link href="/blog" className="text-[#F3B84F] font-bold hover:underline">Go Back to Blog</Link>
    </div>
  );

  return (
    <>
      <Head>
        <title>{post.title} | Nutri Tribe</title>
      </Head>

      <div className="min-h-screen bg-[#FFF8E7] font-sans text-[#3E2723]">
        
        {/* --- NAVIGATION BAR (Placeholder) --- */}
        <nav className="p-4 border-b border-[#3E2723]/10 bg-[#FFF8E7]">
            <div className="container mx-auto">
                <Link href="/blog" className="inline-flex items-center text-[#5D3A2A] hover:text-[#F3B84F] transition-colors font-bold text-sm uppercase tracking-widest">
                    <ArrowLeft size={16} className="mr-2" /> Back to Blog
                </Link>
            </div>
        </nav>

        {/* --- HERO SECTION --- */}
        <header className="relative w-full h-[50vh] min-h-[400px]">
            <img 
                src={post.image} 
                alt={post.title}
                onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null; 
                    target.src = "https://placehold.co/1200x600/5D3A2A/F3B84F?text=Nutri+Tribe"; 
                }}
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723] via-[#3E2723]/60 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
                <div className="container mx-auto max-w-4xl">
                    <span className="bg-[#F3B84F] text-[#3E2723] px-3 py-1 text-xs font-bold uppercase rounded-md mb-4 inline-block">
                        {post.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                        {post.title}
                    </h1>
                    
                    <div className="flex items-center text-white/80 text-sm space-x-6">
                        <div className="flex items-center">
                            <Calendar size={16} className="mr-2 text-[#F3B84F]" />
                            {post.date}
                        </div>
                        <div className="flex items-center">
                            <Clock size={16} className="mr-2 text-[#F3B84F]" />
                            {post.readTime}
                        </div>
                        <div className="flex items-center">
                            <span className="mr-2 text-[#F3B84F]">By</span>
                            Nutri Tribe Team
                        </div>
                    </div>
                </div>
            </div>
        </header>

        {/* --- MAIN CONTENT LAYOUT --- */}
        <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12 max-w-6xl">
            
            {/* ARTICLE CONTENT */}
            <article className="lg:w-2/3">
                {/* Simulated Content Render */}
                <div 
                    className="text-lg leading-relaxed text-[#5D3A2A] font-light"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Share Section */}
                <div className="mt-12 pt-8 border-t border-[#3E2723]/10">
                    <h4 className="font-bold text-[#3E2723] mb-4 flex items-center">
                        <Share2 size={18} className="mr-2" /> Share this article
                    </h4>
                    <div className="flex gap-4">
                        <button className="bg-blue-600 text-white p-2 rounded-full hover:opacity-80"><Facebook size={20} /></button>
                        <button className="bg-sky-500 text-white p-2 rounded-full hover:opacity-80"><Twitter size={20} /></button>
                        <button className="bg-blue-700 text-white p-2 rounded-full hover:opacity-80"><Linkedin size={20} /></button>
                    </div>
                </div>
            </article>

            {/* SIDEBAR */}
            <aside className="lg:w-1/3 space-y-8">
                
                {/* Newsletter Box */}
                <div className="bg-[#3E2723] text-[#FFF8E7] p-8 rounded-2xl text-center">
                    <h3 className="text-2xl font-serif font-bold text-[#F3B84F] mb-2">Join the Tribe</h3>
                    <p className="text-sm mb-6 text-white/80">Get the latest recipes and wellness tips delivered to your inbox.</p>
                    <input 
                        type="email" 
                        placeholder="Your email address" 
                        className="w-full p-3 rounded-lg bg-white/10 border border-[#F3B84F]/30 text-white placeholder-white/50 mb-4 focus:outline-none focus:border-[#F3B84F]"
                    />
                    <button className="w-full bg-[#F3B84F] text-[#3E2723] font-bold py-3 rounded-lg hover:bg-white transition-colors">
                        Subscribe
                    </button>
                </div>

                {/* Recommended Product */}
                <div className="border border-[#3E2723]/10 bg-white p-6 rounded-2xl shadow-sm text-center">
                    <span className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest mb-2 block">Perfect Pairing</span>
                    <h3 className="text-xl font-bold text-[#3E2723] mb-4">Cream & Onion Makhana</h3>
                    <div className="h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                        <img src="/products/mak-cream-onion.png" alt="Product" className="h-32 object-contain" />
                    </div>
                    <p className="text-sm text-[#5D3A2A] mb-4">Enjoy the article? Munch on our best-selling flavor while you read.</p>
                    <button className="w-full border-2 border-[#3E2723] text-[#3E2723] font-bold py-2 rounded-full hover:bg-[#3E2723] hover:text-[#F3B84F] transition-colors">
                        Shop Now
                    </button>
                </div>

            </aside>

        </div>

        {/* --- RELATED POSTS FOOTER --- */}
        <section className="bg-[#EAE0D5] py-16 mt-12">
            <div className="container mx-auto px-4 max-w-6xl">
                <h3 className="text-2xl font-serif font-bold text-[#3E2723] mb-8">Read Next</h3>
                <div className="grid md:grid-cols-2 gap-8">
                    {ALL_POSTS.filter(p => p.id !== post.id).slice(0, 2).map(related => (
                        <Link href={`/blog/${related.id}`} key={related.id} className="group flex gap-4 bg-white p-4 rounded-xl hover:shadow-lg transition-all">
                             <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
                                <img src={related.image} className="w-full h-full object-cover" />
                             </div>
                             <div>
                                <h4 className="font-bold text-[#3E2723] group-hover:text-[#F3B84F] transition-colors mb-2 line-clamp-2">{related.title}</h4>
                                <span className="text-xs text-[#8D6E63] uppercase font-bold">Read Article &rarr;</span>
                             </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>

      </div>
    </>
  );
}