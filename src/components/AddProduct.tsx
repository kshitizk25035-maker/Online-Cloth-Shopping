import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, AlertCircle } from "lucide-react";
import { Product } from "../types";
import { useToast } from "../context/ToastContext";

const INITIAL_FORM_DATA: Omit<Product, "id"> = {
  name: "",
  price: 0,
  description: "",
  category: "",
  imageUrl: "",
};

export default function AddProduct() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [formData, setFormData] = useState<Omit<Product, "id">>(INITIAL_FORM_DATA);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          const newErrors: Record<string, string> = {};
          result.errors.forEach((err: any) => {
            newErrors[err.path[0]] = err.message;
          });
          setErrors(newErrors);
        } else {
          throw new Error(result.message || "Something went wrong while saving");
        }
        return;
      }

      showToast("Archive entry registered successfully");
      navigate("/");
    } catch (err) {
      setErrors({ global: err instanceof Error ? err.message : "Network error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-10 py-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-3 text-nordic-ink/40 font-bold text-[11px] uppercase tracking-[0.3em] hover:text-nordic-ink transition-all mb-10 group"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        Return to Catalog
      </button>

      <div className="bg-white/50 backdrop-blur-xl rounded-[3rem] p-12 border border-nordic-sage/20 shadow-2xl shadow-nordic-ink/5">
        <h1 className="text-4xl font-serif text-nordic-ink mb-3 tracking-tight">Stock Entry</h1>
        <p className="text-nordic-ink/40 mb-10 pb-8 border-b border-nordic-sage/20 text-sm font-serif italic">Curating the Nordic essentials collection</p>

        {errors.global && (
          <div className="mb-8 p-5 bg-red-50/50 border border-red-100 text-red-600 rounded-3xl flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
            <AlertCircle size={18} />
            {errors.global}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-[10px] font-black uppercase text-nordic-ink/40 mb-3 tracking-[0.2em] ml-2">Title</label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Handmade Woolen Scarf"
              className="w-full px-8 py-5 rounded-[2rem] border border-nordic-sage/20 bg-nordic-bone/30 focus:bg-white focus:border-primary focus:ring-8 focus:ring-primary/5 outline-none transition-all font-serif italic text-lg placeholder:text-nordic-ink/20"
            />
            {errors.name && <p className="mt-2 text-[10px] text-red-500 font-bold uppercase tracking-widest ml-3">{errors.name}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <label className="block text-[10px] font-black uppercase text-nordic-ink/40 mb-3 tracking-[0.2em] ml-2">Price (₹)</label>
              <input
                required
                type="number"
                name="price"
                value={formData.price || ""}
                onChange={handleChange}
                placeholder="0"
                className="w-full px-8 py-5 rounded-[2rem] border border-nordic-sage/20 bg-nordic-bone/30 focus:bg-white focus:border-primary focus:ring-8 focus:ring-primary/5 outline-none transition-all font-serif text-lg placeholder:text-nordic-ink/20"
              />
              {errors.price && <p className="mt-2 text-[10px] text-red-500 font-bold uppercase tracking-widest ml-3">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-nordic-ink/40 mb-3 tracking-[0.2em] ml-2">Classification</label>
              <div className="relative">
                <select
                  required
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-8 py-5 rounded-[2rem] border border-nordic-sage/20 bg-nordic-bone/30 focus:bg-white focus:border-primary focus:ring-8 focus:ring-primary/5 outline-none transition-all font-serif italic opacity-70 appearance-none cursor-pointer"
                >
                  <option value="">-- Select --</option>
                  <option value="Shirts">Shirts</option>
                  <option value="T-shirts">T-shirts</option>
                  <option value="Jeans">Jeans</option>
                  <option value="Winter Wear">Winter Wear</option>
                  <option value="Accessories">Accessories</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-nordic-ink/30 italic">↓</div>
              </div>
              {errors.category && <p className="mt-2 text-[10px] text-red-500 font-bold uppercase tracking-widest ml-3">{errors.category}</p>}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-nordic-ink/40 mb-3 tracking-[0.2em] ml-2">Asset Reference (URL)</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-8 py-5 rounded-[2rem] border border-nordic-sage/20 bg-nordic-bone/30 focus:bg-white focus:border-primary focus:ring-8 focus:ring-primary/5 outline-none transition-all font-mono text-xs text-nordic-ink/60 placeholder:text-nordic-ink/20"
            />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-nordic-ink/40 mb-3 tracking-[0.2em] ml-2">Item Brief</label>
            <textarea
              required
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Material origin, ethical sourcing, and fit details..."
              className="w-full px-8 py-6 rounded-[2.5rem] border border-nordic-sage/20 bg-nordic-bone/30 focus:bg-white focus:border-primary focus:ring-8 focus:ring-primary/5 outline-none transition-all font-serif italic text-lg leading-relaxed placeholder:text-nordic-ink/20 resize-none"
            />
            {errors.description && <p className="mt-2 text-[10px] text-red-500 font-bold uppercase tracking-widest ml-3">{errors.description}</p>}
          </div>

          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full bg-nordic-ink text-nordic-bone py-5 rounded-full font-bold text-[11px] uppercase tracking-[0.4em] hover:bg-primary disabled:bg-nordic-ink/10 transition-all shadow-2xl shadow-nordic-ink/10 active:scale-[0.98] flex items-center justify-center gap-4 mt-4"
          >
            <Save size={16} />
            {isSubmitting ? "Syncing Archive..." : "Register Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
