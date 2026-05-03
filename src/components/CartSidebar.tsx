import React from "react";
import { X, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cart, removeFromCart, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-nordic-ink/40 backdrop-blur-sm z-[100]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-nordic-bone shadow-2xl z-[101] flex flex-col"
          >
            <div className="p-8 border-b border-nordic-sage/20 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-serif text-nordic-ink">Your Bag</h2>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nordic-ink/40 mt-1">
                  {totalItems} {totalItems === 1 ? 'Object' : 'Objects'} Reserved
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-nordic-sage/10 rounded-full transition-colors"
              >
                <X size={24} className="text-nordic-ink" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} className="text-nordic-sage/30 mb-6" />
                  <p className="font-serif italic text-nordic-ink/40 text-lg">The bag is currently empty.</p>
                  <button 
                    onClick={onClose}
                    className="mt-8 text-primary font-bold text-[10px] uppercase tracking-[0.3em] hover:opacity-70 transition-opacity"
                  >
                    Continue Exploration
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-6 group">
                    <div className="w-24 h-32 bg-nordic-sage/10 rounded-2xl overflow-hidden flex-shrink-0 border border-nordic-sage/10">
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-center flex-grow">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-serif text-lg text-nordic-ink">{item.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-nordic-ink/20 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">
                        {item.category}
                      </p>
                      <div className="flex justify-between items-end mt-4">
                        <span className="text-sm font-serif italic text-nordic-ink/40">qty: {item.quantity}</span>
                        <span className="font-serif text-lg text-nordic-ink">₹{item.price.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 bg-white/50 backdrop-blur-xl border-t border-nordic-sage/20 space-y-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-nordic-ink/40">Total Value</span>
                  <span className="text-3xl font-serif text-nordic-ink">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <button className="w-full py-5 bg-nordic-ink text-nordic-bone font-bold text-[12px] uppercase tracking-[0.4em] rounded-full hover:bg-primary transition-all shadow-2xl flex items-center justify-center gap-4 group">
                  Finalize Acquisition
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
