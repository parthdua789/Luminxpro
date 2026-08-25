import React, { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { ScrollStory } from '../components/ScrollStory';
import { FeaturedProduct } from '../components/FeaturedProduct';
import { ProductBenefits } from '../components/ProductBenefits';
import { BeamInteractiveSimulator } from '../components/BeamInteractiveSimulator';
import { ProductCard } from '../components/ProductCard';
import { ProductFinder } from '../components/ProductFinder';
import { CommunitySection } from '../components/CommunitySection';
import { ReviewSection } from '../components/ReviewSection';
import { Newsletter } from '../components/Newsletter';
import { PRODUCTS } from '../data/products';
import { ArrowRight, Flame, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface HomePageProps {
  navigate: (path: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate, onSelectProduct }) => {
  const { activeBike } = useShop();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('ALL');

  const categories = ['ALL', 'Auxiliary Lights', 'LED Headlights', 'Electrical Accessories'];

  const filteredProducts = PRODUCTS.filter(p => {
    if (activeCategoryFilter === 'ALL') return true;
    return p.category === activeCategoryFilter;
  }).slice(0, 6);

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100">
      {/* 1. Cinematic Hero Section */}
      <HeroSection
        onShopClick={() => navigate('/shop')}
        onExploreClick={() => navigate('/collections')}
      />

      {/* 2. Bold Brand Statement Ticker */}
      <div className="border-y border-cyan-500/20 bg-gradient-to-r from-slate-950 via-cyan-950/30 to-slate-950 py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-around gap-4 text-xs font-mono tracking-widest text-slate-300">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            12,000 RAW LUMENS
          </span>
          <span className="hidden sm:inline text-slate-600">/</span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            IP68 SUBMERSIBLE WATERPROOF
          </span>
          <span className="hidden sm:inline text-slate-600">/</span>
          <span className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            DUAL-COLOR 6000K & 3000K AMBER
          </span>
          <span className="hidden sm:inline text-slate-600">/</span>
          <span className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-400" />
            AEROSPACE 6063 BILLET CNC
          </span>
        </div>
      </div>

      {/* 3. Apple-Style 4-Frame Scroll Story */}
      <ScrollStory onShopNow={() => navigate('/shop')} />

      {/* 4. Deep Spotlight: Flagship X-Series Auxiliary Pods */}
      <FeaturedProduct onViewProduct={onSelectProduct} />

      {/* 5. Four Core Pillars: Product Benefits */}
      <ProductBenefits />

      {/* 6. Interactive Night Road Beam Visualizer Simulator */}
      <BeamInteractiveSimulator onShopLights={() => navigate('/shop')} />

      {/* 7. Best Sellers Catalog Showcase */}
      <section className="py-24 sm:py-32 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Precision Performance Gear</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight uppercase">
                FEATURED <span className="text-cyan-400">HARDWARE</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-2 font-sans max-w-xl">
                {activeBike 
                  ? `Showing top lighting upgrades compatible with your ${activeBike.brand} ${activeBike.model}.`
                  : 'Battle-tested on highway runs and mountain trails across the country.'}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
                    activeCategoryFilter === cat
                      ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-500/25'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => navigate('/shop')}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white font-mono font-bold text-sm tracking-wider transition-all shadow-xl hover:shadow-cyan-950/50 group"
            >
              <span>VIEW COMPLETE LUMINXPRO COLLECTION</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. Interactive Recommendation Tool: Product Finder */}
      <ProductFinder onSelectProduct={onSelectProduct} />

      {/* 9. The Rider Community Gallery (#LuminxPro) */}
      <CommunitySection />

      {/* 10. Verified Rider Reviews */}
      <ReviewSection />

      {/* 11. VIP Newsletter Signup */}
      <Newsletter />
    </div>
  );
};
