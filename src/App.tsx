import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddProduct from "./components/AddProduct";
import ProductDetail from "./components/ProductDetail";
import CartSidebar from "./components/CartSidebar";
import { CartProvider, useCart } from "./context/CartContext";
import { ToastProvider, useToast } from "./context/ToastContext";

function AppContent() {
  const { isCartOpen, setIsCartOpen } = useCart();
  
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-nordic-bone">
        <Navbar />
        <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-nordic-sage/10 py-12">
          <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-left">
              <h3 className="font-serif text-xl text-nordic-ink mb-2">UrbanThreads</h3>
              <p className="text-nordic-ink/40 text-sm font-serif italic">Curated Essentials from the North</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-ink/30 mb-2">Social</p>
              <div className="flex gap-6 justify-center md:justify-end">
                {["Instagram", "Pinterest", "Journal"].map(item => (
                  <span key={item} className="text-[11px] font-bold uppercase tracking-widest text-nordic-ink/60 hover:text-primary cursor-pointer transition-colors">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ToastProvider>
  );
}
