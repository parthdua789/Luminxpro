import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Zap, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  CheckCircle2,
  Sliders,
  ChevronRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeaturedProductProps {
  onViewProduct: (id: string) => void;
}

export const FeaturedProduct: React.FC<FeaturedProductProps> = ({ onViewProduct }) => {
  const { addToCart, toggleWishlist, isInWishlist, activeBike } = useShop();
  const product = PRODUCTS.find(p => p.id === 'x-series-aux') || PRODUCTS[0];

  const [activeBeamMode, setActiveBeamMode] = useState<number>(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const beamModes = [
    { name: 'DUAL COMBO', desc: '6000K Spot + 3000K Amber Fog (12,000 LM)', color: 'from-cyan-400 to-amber-400' },
    { name: 'HYPER SPOT', desc: '6000K Pure White 450M Long Throw', color: 'from-sky-400 to-cyan-200' },
    { name: 'AMBER FOG', desc: '3000K Low-Slung Mist Cutting Carpet', color: 'from-amber-400 to-yellow-500' },
    { name: 'ALERT STROBE', desc: 'High-Visibility Emergency Pulsing Flasher', color: 'from-cyan-400 to-rose-400' },
  ];

  const hotspots = [
    { id: 1, x: '52%', y: '42%', title: 'TIR Collimator Lens', text: 'Ultra-clear hard-coated polycarbonate lens creating laser horizontal cutoff.' },
    { id: 2, x: '28%', y: '65%', title: '6063 CNC Billet Casing', text: 'Aerospace aluminum with cooling fins shedding heat at 140+ km/h.' },
    { id: 3, x: '78%', y: '72%', title: '304 Stainless Mounts', text: 'Multi-axis 360° rotational bracket with TPU anti-vibration shims.' },
  ];

  const isFav = isInWishlist(product.id);

  return (
    <section className="relative bg-[#07080c] py-24 sm:py-32 border-t border-slate-900 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-cyan-950/25 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-blue-950/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Flagship Auxiliary Illumination</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight uppercase">
              LUMINXPRO <span className="text-cyan-400">X-SERIES</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 font-sans max-w-xl">
              Engineered for uncompromising riders. The dual-projector pod that redefines night visibility.
            </p>
          </div>

          <button
            onClick={() => onViewProduct(product.id)}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 tracking-wider transition-colors"
          >
            <span>FULL TECHNICAL SPECS</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Main Product Showcase Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-xl">
          {/* Left: Product Interactive Viewer & Hotspots */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative aspect-4/3 rounded-2xl bg-[#090b11] border border-slate-800/80 flex items-center justify-center overflow-hidden p-6 group">
              {/* Product Visual */}
              <motion.img
                key={selectedImageIndex}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-[380px] w-auto object-contain z-10 transition-transform duration-500 group-hover:scale-105"
              />

              {/* Dynamic Aura Glow based on Beam Mode */}
              <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none" />
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full blur-[90px] opacity-40 pointer-events-none transition-all duration-500"
                style={{
                  backgroundColor: activeBeamMode === 2 ? '#ffaa00' : '#00d2ff'
                }}
              />

              {/* Interactive Hotspots */}
              {hotspots.map(spot => (
                <div
                  key={spot.id}
                  className="absolute z-20"
                  style={{ top: spot.y, left: spot.x }}
                >
                  <button
                    onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
                    className="relative w-7 h-7 rounded-full bg-cyan-400 text-black flex items-center justify-center font-mono text-xs font-black shadow-lg shadow-cyan-400/50 hover:scale-110 transition-transform"
                    aria-label={`Hotspot: ${spot.title}`}
                  >
                    <span>+</span>
                    <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-60 pointer-events-none" />
                  </button>

                  {/* Hotspot Tooltip */}
                  <AnimatePresence>
                    {activeHotspot === spot.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute bottom-9 left-1/2 -translate-x-1/2 w-56 p-3 rounded-xl bg-[#090b11] border border-cyan-500/50 text-white shadow-2xl text-xs z-30"
                      >
                        <div className="font-bold text-cyan-400 font-mono mb-1">{spot.title}</div>
                        <p className="text-slate-300 leading-snug">{spot.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Top Tag Badges */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cyan-400 text-black font-mono font-black text-[11px] tracking-wider uppercase">
                  {product.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-slate-300 font-mono text-[11px]">
                  12,000 LM PAIR
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails & Beam Mode Bar */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl border p-1 bg-slate-950 overflow-hidden transition-all ${
                      selectedImageIndex === idx ? 'border-cyan-400 shadow-md shadow-cyan-500/30' : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>

              {/* Quick Beam Trigger Pills */}
              <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 w-full sm:w-auto overflow-x-auto">
                {beamModes.map((mode, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveBeamMode(idx)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold whitespace-nowrap transition-all ${
                      activeBeamMode === idx
                        ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Pricing, Specs, Guarantee & Purchase Engine */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Rating & Reviews */}
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-mono font-bold text-white">{product.rating}</span>
                <span className="text-xs text-slate-400">({product.reviewCount} Verified Rider Reviews)</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">
                {product.name}
              </h3>
              <p className="text-sm font-mono text-cyan-400 mt-1">{product.subtitle}</p>

              {/* Price Row */}
              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-base sm:text-lg font-mono text-slate-500 line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 font-mono text-xs font-bold">
                  {product.discount}% OFF
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400 mt-1">
                Inclusive of all taxes • Free Express Air Delivery
              </p>

              {/* Motorcycle Fitment Card */}
              <div className="mt-5 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Fitment: {activeBike ? `${activeBike.brand} ${activeBike.model}` : 'Universal (22mm - 28mm Bars)'}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">
                    Guaranteed Fit
                  </span>
                </div>
              </div>

              {/* Bullet Features */}
              <ul className="mt-5 space-y-2 text-xs text-slate-300 font-sans">
                {product.features.slice(0, 4).map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => addToCart(product, 1)}
                  className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-black font-extrabold font-mono text-sm tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.01] active:scale-[0.99] transition-all"
                  id="featured-add-to-cart"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART • ₹{product.price.toLocaleString('en-IN')}</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-4 rounded-xl border transition-all ${
                    isFav
                      ? 'bg-rose-950/40 border-rose-500/60 text-rose-400'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500'
                  }`}
                  aria-label="Save to Wishlist"
                  id="featured-wishlist-toggle"
                >
                  <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-400' : ''}`} />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono text-slate-400 mt-2">
                <div className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>2-Yr Replacement</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Express Air Shipping</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                  <span>14-Day Hassle Return</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
