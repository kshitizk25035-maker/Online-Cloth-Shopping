import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Product } from "../types";
import { Loader2, Search, Filter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["All", "Shirts", "T-shirts", "Jeans", "Winter Wear", "Accessories"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("Failed to load products");
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Backend server error");
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="mt-4 text-nordic-ink/40 font-medium tracking-wide font-serif italic text-sm">Harvesting collection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-32 px-10">
        <div className="max-w-md mx-auto bg-white/50 backdrop-blur-xl p-12 rounded-[3rem] border border-red-100 shadow-2xl shadow-red-900/5">
          <p className="text-red-500 font-serif italic text-lg mb-8">{error}</p>
          <button 
            onClick={fetchProducts}
            className="px-8 py-3 bg-nordic-ink text-nordic-bone font-bold text-[11px] uppercase tracking-[0.3em] rounded-full hover:bg-primary transition-all shadow-xl active:scale-95"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-7xl mx-auto px-10 py-20"
    >
      <header className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-nordic-sage/20 pb-16 mb-20 gap-12">
        <motion.div variants={itemVariants} className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-primary"></span>
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary">Est. 1997</span>
          </div>
          <h1 className="text-6xl font-serif tracking-tight text-nordic-ink sm:text-7xl lg:text-8xl leading-[0.9]">
            The <span className="text-nordic-sage italic">Core</span> Collection.
          </h1>
          <p className="text-nordic-ink/50 mt-10 text-xl font-serif italic leading-relaxed max-w-xl">
            Sourced ethically, designed purposefully. Our objects are born from the intersection of functionalism and natural aesthetics.
          </p>
        </motion.div>
        
        <motion.div variants={itemVariants} className="w-full lg:max-w-sm space-y-8">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-nordic-ink/20 group-focus-within:text-primary transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search Archive..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-5 bg-white/40 border border-nordic-sage/20 rounded-full focus:outline-none focus:ring-8 focus:ring-primary/5 focus:border-primary transition-all font-serif italic text-sm shadow-sm backdrop-blur-md"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  selectedCategory === cat 
                    ? "bg-primary text-nordic-bone shadow-lg shadow-primary/20" 
                    : "bg-white/50 text-nordic-ink/40 border border-nordic-sage/20 hover:border-nordic-ink/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-20">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit={{ scale: 0.8, opacity: 0 }}
              className="group flex flex-col"
            >
              <Link to={`/product/${product.id}`} className="block h-[480px] bg-nordic-sage/5 overflow-hidden relative rounded-[3rem] border border-nordic-sage/10 mb-8">
                <img
                  referrerPolicy="no-referrer"
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-nordic-ink/0 group-hover:bg-nordic-ink/5 transition-colors duration-500"></div>
                
                <div className="absolute top-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-nordic-bone/95 backdrop-blur-xl p-4 rounded-full shadow-2xl text-primary border border-nordic-sage/20">
                    <Search size={20} />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-nordic-bone/95 backdrop-blur-xl px-6 py-3 rounded-2xl shadow-2xl border border-nordic-sage/20 text-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-nordic-ink/60">View More Product Details</span>
                  </div>
                </div>
              </Link>
              
              <div className="flex flex-col flex-grow">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">
                    {product.category}
                  </span>
                  <span className="text-xl font-serif italic text-nordic-ink/80 tracking-tight">₹{product.price.toLocaleString('en-IN')}</span>
                </div>
                
                <Link to={`/product/${product.id}`} className="inline-block group-hover:translate-x-1 transition-transform">
                  <h3 className="text-2xl font-serif text-nordic-ink mb-4 group-hover:text-primary transition-colors leading-tight">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-sm text-nordic-ink/40 line-clamp-2 leading-relaxed mb-10 font-serif italic h-10">
                  {product.description}
                </p>

                <button 
                  onClick={() => addToCart(product)}
                  className="mt-auto w-full py-5 bg-nordic-ink text-nordic-bone font-bold text-[11px] uppercase tracking-[0.4em] rounded-full hover:bg-primary transition-all shadow-xl shadow-nordic-ink/5 active:scale-[0.97] outline outline-offset-4 outline-transparent hover:outline-primary/20"
                >
                  Add to Bag
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.section variants={itemVariants} className="mt-40 border-t border-nordic-sage/20 pt-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary mb-6 block">Editorial</span>
            <h2 className="text-5xl font-serif text-nordic-ink mb-8 leading-tight">
              Observations on <br /> <span className="italic text-nordic-sage">Texture & Form</span>
            </h2>
            <p className="text-lg font-serif italic text-nordic-ink/50 mb-12 max-w-md leading-relaxed">
              Our latest journal entry explores the intersection of raw materiality and modern functionalism.
            </p>
            <button className="text-[11px] font-bold uppercase tracking-[0.3em] text-nordic-ink border-b border-primary pb-2 hover:text-primary transition-colors">
              Read the Journal
            </button>
          </div>
          <div className="relative aspect-video rounded-[3rem] overflow-hidden bg-nordic-sage/10">
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              alt="Texture detail"
            />
          </div>
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className="mt-40 bg-nordic-ink text-nordic-bone rounded-[4rem] p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="text-[11px] font-black uppercase tracking-[0.5em] text-primary/60 mb-6 block">Newsletter</span>
          <h2 className="text-4xl sm:text-5xl font-serif mb-8 leading-tight">Join the Archive Circle</h2>
          <p className="text-nordic-bone/40 font-serif italic text-lg mb-12">
            Receive monthly dispatches on product drops, ethical sourcing updates, and design philosophy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="vibe@nature.land" 
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-8 py-4 outline-none focus:border-primary transition-colors font-serif italic"
            />
            <button className="bg-primary text-nordic-bone px-10 py-4 rounded-full font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-nordic-ink transition-all">
              Join
            </button>
          </div>
        </div>
      </motion.section>

      {filteredProducts.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-40 bg-white/30 backdrop-blur-sm rounded-[4rem] border border-nordic-sage/20"
        >
          <Filter className="mx-auto mb-6 text-nordic-sage/40" size={48} strokeWidth={1} />
          <p className="text-nordic-ink/40 font-serif italic text-xl">The archive holds no such object at this moment.</p>
          <button 
            onClick={() => {setSearchQuery(""); setSelectedCategory("All")}}
            className="mt-8 text-primary font-bold text-[10px] uppercase tracking-[0.4em] hover:opacity-70 transition-opacity"
          >
            Clear Selected Paradigms
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
