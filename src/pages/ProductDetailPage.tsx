import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { MOTORCYCLE_DATABASE, BRACKET_SIZES } from '../data/bikes';
import { ProductCard } from '../components/ProductCard';
import { ReviewSection } from '../components/ReviewSection';
import { useShop } from '../context/ShopContext';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Zap, 
  Check, 
  Bike, 
  Plus, 
  Minus, 
  ArrowLeft, 
  Sparkles, 
  Box, 
  Wrench, 
  CheckCircle2, 
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProductDetailPageProps {
  productId: string;
  navigate: (path: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  navigate,
  onSelectProduct,
}) => {
  const { addToCart, toggleWishlist, isInWishlist, activeBike, checkFitment, addToRecentlyViewed } = useShop();

  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedBracket, setSelectedBracket] = useState<string>(BRACKET_SIZES[1].name);
  const [activeTab, setActiveTab] = useState<'specs' | 'box' | 'wiring' | 'bikes'>('specs');
  const [beamSimulatorMode, setBeamSimulatorMode] = useState<'combo' | 'spot' | 'fog'>('combo');

  const isFav = isInWishlist(product.id);
  const fitment = checkFitment(product.id, activeBike);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    addToRecentlyViewed(product);
  }, [productId]);

  const handleAddToCart = () => {
    addToCart(product, quantity, undefined, selectedBracket);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, undefined, selectedBracket);
    navigate('/checkout');
  };

  // Related products
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <button onClick={() => navigate('/')} className="hover:text-cyan-400">HOME</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('/shop')} className="hover:text-cyan-400">SHOP</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-cyan-400 truncate">{product.name}</span>
        </div>

        {/* Top Product Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl">
          {/* Left: Gallery & Interactive Visualizer */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-4/3 rounded-2xl bg-[#090b11] border border-slate-800 flex items-center justify-center overflow-hidden p-6 group">
              {/* Product Visual */}
              <motion.img
                key={`${selectedImageIdx}-${productId}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                src={product.images[selectedImageIdx] || product.images[0]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-[380px] w-auto object-contain z-10 transition-transform duration-500 group-hover:scale-105"
              />

              {/* Dynamic Aura Glow */}
              <div
                className="absolute inset-0 blur-[90px] opacity-40 pointer-events-none transition-all duration-700"
                style={{
                  backgroundColor: beamSimulatorMode === 'fog' ? '#ffaa00' : '#00d2ff'
                }}
              />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                {product.badge && (
                  <span className="px-3 py-1 rounded-full bg-cyan-400 text-black font-mono font-black text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/30">
                    {product.badge}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-slate-300 font-mono text-xs backdrop-blur-md">
                  {product.specs?.lumenOutput !== 'N/A' ? product.specs.lumenOutput : 'Universal Fit'}
                </span>
              </div>
            </div>

            {/* Thumbnail Carousel & Beam Preview */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-16 h-16 rounded-xl border p-1 bg-slate-950 overflow-hidden transition-all ${
                      selectedImageIdx === idx ? 'border-cyan-400 shadow-md shadow-cyan-500/30' : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>

              {/* Beam Mode Selector */}
              <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 px-2 uppercase">BEAM:</span>
                <button
                  onClick={() => setBeamSimulatorMode('combo')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold ${
                    beamSimulatorMode === 'combo' ? 'bg-cyan-500 text-black' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Combo
                </button>
                <button
                  onClick={() => setBeamSimulatorMode('spot')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold ${
                    beamSimulatorMode === 'spot' ? 'bg-sky-400 text-black' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  6000K Spot
                </button>
                <button
                  onClick={() => setBeamSimulatorMode('fog')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold ${
                    beamSimulatorMode === 'fog' ? 'bg-amber-400 text-black' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  3000K Fog
                </button>
              </div>
            </div>
          </div>

          {/* Right: Product Details, Fitment, Options & Buying Engine */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Rating */}
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-mono font-bold text-white">{product.rating}</span>
                <span className="text-xs text-slate-400">({product.reviewCount} Verified Rider Reviews)</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black font-display text-white tracking-tight">
                {product.name}
              </h1>
              <p className="text-sm font-mono text-cyan-400 mt-1">{product.subtitle}</p>

              {/* Price Row */}
              <div className="mt-4 flex items-baseline gap-3">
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
              <p className="text-xs font-mono text-slate-400 mt-1">
                Inclusive of GST • Free Express Shipping (2-4 Business Days)
              </p>

              {/* Motorcycle Fitment Tag */}
              <div className="mt-5 p-3.5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                  <Bike className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>
                    Fitment Status: <strong>{fitment.note}</strong>
                  </span>
                </div>
              </div>

              {/* Bracket Size Selector */}
              {product.category.includes('Auxiliary') || product.category.includes('Mounting') ? (
                <div className="mt-5">
                  <label className="block text-xs font-mono text-slate-300 mb-2 uppercase tracking-wider">
                    Select Clamp / Bracket Diameter:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {BRACKET_SIZES.slice(0, 4).map(b => (
                      <button
                        key={b.name}
                        onClick={() => setSelectedBracket(b.name)}
                        className={`p-2 rounded-xl text-left border text-xs font-mono transition-all ${
                          selectedBracket === b.name
                            ? 'bg-cyan-950/60 border-cyan-400 text-cyan-300 font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold">{b.name}</div>
                        <div className="text-[10px] text-slate-500 truncate">{b.typicalLocation}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Quantity Controls */}
              <div className="mt-6 flex items-center gap-4">
                <span className="text-xs font-mono text-slate-400 uppercase">Quantity:</span>
                <div className="flex items-center rounded-xl bg-slate-900 border border-slate-700">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-slate-400 hover:text-white"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-mono font-bold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-slate-400 hover:text-white"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs font-mono text-emerald-400">In Stock (Ships in 24 Hours)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-black font-extrabold font-mono text-sm tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-4 rounded-xl border transition-all ${
                    isFav
                      ? 'bg-rose-950/40 border-rose-500/60 text-rose-400'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                  }`}
                  aria-label="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-400' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-white font-mono font-bold text-xs tracking-wider transition-all"
              >
                BUY NOW WITH 1-CLICK CHECKOUT
              </button>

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

        {/* Detailed Interactive Specifications Tabs */}
        <div className="mt-16 bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* Tab Navigation */}
          <div className="flex items-center gap-2 sm:gap-6 border-b border-slate-800 pb-4 overflow-x-auto scrollbar-none">
            {[
              { id: 'specs', label: 'TECHNICAL SPECS' },
              { id: 'box', label: "WHAT'S IN THE BOX" },
              { id: 'wiring', label: 'INSTALLATION & WIRING' },
              { id: 'bikes', label: 'COMPATIBLE MOTORCYCLES' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-2 text-xs font-mono font-bold tracking-wider relative whitespace-nowrap transition-colors ${
                  activeTab === tab.id ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="detailTabActive"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab 1: Specs */}
          {activeTab === 'specs' && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-white font-bold text-right">{val}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: In The Box */}
          {activeTab === 'box' && (
            <div className="mt-8 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs">
                {(product.boxContents || product.inTheBox || [
                  'LuminxPro Lighting Hardware Unit(s)',
                  'CNC 6063 Aerospace Mounting Brackets',
                  'Heavy-Duty 304 Stainless Steel Hardware Kit',
                  'Plug & Play Waterproof Relay Harness',
                  'Rider Decal Pack & 2-Year Warranty Card',
                ]).map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
                    <Box className="w-5 h-5 text-cyan-400 shrink-0" />
                    <span className="text-slate-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Installation & Wiring */}
          {activeTab === 'wiring' && (
            <div className="mt-8 space-y-6">
              <div className="p-6 rounded-2xl bg-slate-950 border border-cyan-500/30">
                <h4 className="text-sm font-bold font-display text-white uppercase flex items-center gap-2 mb-3">
                  <Wrench className="w-4 h-4 text-cyan-400" />
                  <span>STEP-BY-STEP PLUG & PLAY WIRING GUIDE</span>
                </h4>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  LuminxPro lights include a 40A waterproof relay harness. Connect the Red (+) and Black (-) eyelet terminals directly to your motorcycle battery. The yellow trigger wire taps into your high beam or ignition switch, providing instant isolated power without stressing your ECU or headlight fuse.
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-cyan-400 font-bold block mb-1">1. MOUNT PODS</span>
                    <span className="text-slate-400 text-[11px]">Attach to 22-28mm crash guard or fork bracket and tighten to 12 Nm.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-cyan-400 font-bold block mb-1">2. ROUTE HARNESS</span>
                    <span className="text-slate-400 text-[11px]">Route harness along the frame away from hot exhaust headers.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-cyan-400 font-bold block mb-1">3. SWITCH & POWER</span>
                    <span className="text-slate-400 text-[11px]">Clamp switch to handlebar and connect fused terminals to battery.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Compatible Bikes */}
          {activeTab === 'bikes' && (
            <div className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {MOTORCYCLE_DATABASE.map((bike, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-mono text-cyan-400 font-bold">{bike.brand}</div>
                      <div className="text-xs font-bold text-white font-display">{bike.model}</div>
                      <div className="text-[10px] font-mono text-slate-400">{bike.bracketSize}</div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-black font-display text-white uppercase tracking-tight mb-8">
              YOU MAY ALSO <span className="text-cyan-400">NEED</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map(rel => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}

        {/* Customer Reviews for this product */}
        <div className="mt-16">
          <ReviewSection productId={product.id} />
        </div>
      </div>
    </div>
  );
};
