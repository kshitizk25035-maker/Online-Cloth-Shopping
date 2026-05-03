import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBag, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/products/${id}`, { 
          signal: controller.signal 
        });
        
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-10 py-20 text-center">
        <h2 className="text-3xl font-serif text-nordic-ink mb-4">Product Not Found</h2>
        <button 
          onClick={() => navigate("/")}
          className="text-primary font-bold uppercase tracking-widest text-[11px]"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-10 py-16"
    >
      <button 
        onClick={() => navigate("/")}
        className="flex items-center gap-3 text-nordic-ink/40 font-bold text-[11px] uppercase tracking-[0.3em] hover:text-nordic-ink transition-all mb-12 group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-[3rem] overflow-hidden bg-nordic-sage/10 border border-nordic-sage/20 aspect-[4/5]"
        >
          <img 
            src={product.imageUrl} 
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary">
              {product.category}
            </span>
            <span className="h-[1px] w-8 bg-nordic-sage/30"></span>
            <span className="text-[11px] font-bold text-nordic-ink/40 uppercase tracking-widest">
              SKU: {product.id.padStart(6, '0')}
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-serif text-nordic-ink leading-[1.1] mb-8">
            {product.name}
          </h1>

          <p className="text-2xl font-serif italic text-primary mb-10">
            ₹{product.price.toLocaleString('en-IN')}
          </p>

          <div className="space-y-6 mb-12">
            <p className="text-lg font-serif italic text-nordic-ink/60 leading-relaxed border-l-2 border-nordic-sage/30 pl-6">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-12">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 rounded-full bg-nordic-sage/10 flex items-center justify-center text-primary">
                <ShieldCheck size={20} />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-nordic-ink/50">Ethical</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 rounded-full bg-nordic-sage/10 flex items-center justify-center text-primary">
                <Truck size={20} />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-nordic-ink/50">Sustainable</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 rounded-full bg-nordic-sage/10 flex items-center justify-center text-primary">
                <RefreshCw size={20} />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-nordic-ink/50">Organic</span>
            </div>
          </div>

          <button 
            onClick={() => addToCart(product)}
            className="w-full py-5 bg-nordic-ink text-nordic-bone font-bold text-[12px] uppercase tracking-[0.4em] rounded-full hover:bg-primary transition-all shadow-2xl shadow-nordic-ink/10 active:scale-[0.98] flex items-center justify-center gap-4"
          >
            <ShoppingBag size={18} />
            Add to Bag
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
