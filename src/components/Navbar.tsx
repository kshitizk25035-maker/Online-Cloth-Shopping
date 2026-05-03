import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();

  const links = [
    { to: "/", label: "Collection" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-nordic-bone/80 backdrop-blur-md border-b border-nordic-ink/5">
      <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif tracking-tight text-nordic-ink flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-nordic-bone font-serif text-lg italic italic-small transition-transform hover:rotate-12 outline outline-offset-2 outline-primary/20">UT</div>
          <span className="font-medium">UrbanThreads</span>
        </Link>

        <div className="flex items-center space-x-12">
          <div className="hidden sm:flex space-x-10">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[11px] font-bold uppercase tracking-[0.25em] transition-all duration-300 ${
                  location.pathname === link.to ? "text-primary" : "text-nordic-ink/40 hover:text-nordic-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          <div 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center space-x-3 text-nordic-ink bg-nordic-sage/20 border border-nordic-sage/30 px-6 py-2.5 rounded-full font-bold text-[10px] tracking-widest uppercase hover:bg-nordic-sage/40 transition-all cursor-pointer shadow-sm group"
          >
            <ShoppingCart size={14} className="text-primary group-hover:scale-110 transition-transform" />
            <span>Bag ({totalItems})</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
