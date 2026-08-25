import React from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight, Sparkles, Compass, Flame, ShieldCheck, Zap } from 'lucide-react';

interface CollectionsPageProps {
  onSelectProduct: (productId: string) => void;
  navigate: (path: string) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ onSelectProduct, navigate }) => {
  const collections = [
    {
      id: 'expedition',
      title: 'HIMALAYAN EXPEDITION SERIES',
      subtitle: 'Engineered for High-Altitude Freezes, Dense Fog & Extreme Monsoons',
      description: 'Tested across the world’s most demanding mountain passes. High-output 3000K selective amber fog lights with IP68 submersible seals and heated breather membranes.',
      badge: 'HIGH ALTITUDE READY',
      image: '/src/assets/images/touring_adventure_night_1787636400887.jpg',
      icon: Compass,
      productIds: ['vortex-fog', 'x-series-aux', 'smartpro-harness'],
    },
    {
      id: 'night-apex',
      title: 'NIGHT APEX SUPERBIKE SERIES',
      subtitle: 'Aerodynamic Hyper-Spot Throw for Trackways & Fast Highways',
      description: 'Ultra-tight 10° optical pencil beams throwing light up to 450 meters down unlit asphalt straightaways, packaged in low-drag aerospace billet housings.',
      badge: '450M LASER SPOT',
      image: '/src/assets/images/hero_superbike_night_1787636358906.jpg',
      icon: Flame,
      productIds: ['x-series-aux', 'phantom-lightbar', 'apex-pulse-indicators'],
    },
    {
      id: 'classic-retro',
      title: 'URBAN CLASSIC & SCRAMBLER',
      subtitle: 'Modern Projector Technology with Timeless Round Headlight Aesthetics',
      description: 'Direct 7-inch bucket H4 replacements featuring iconic electric-blue halo daytime running lights and razor-sharp horizontal cutoffs.',
      badge: 'DIRECT H4 RETROFIT',
      image: '/src/assets/images/matrix_led_headlight_1787636387303.jpg',
      icon: Sparkles,
      productIds: ['aeromatrix-7inch', 'apex-pulse-indicators', 'smartpro-harness'],
    },
  ];

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Curated Performance Setups</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display text-white tracking-tight uppercase">
            THEMED <span className="text-cyan-400">COLLECTIONS</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base mt-3 font-sans max-w-xl mx-auto">
            Purpose-built lighting setups matched to your riding terrain, motorcycle archetype, and expedition requirements.
          </p>
        </div>

        {/* Collection Blocks */}
        <div className="space-y-20">
          {collections.map((col, idx) => {
            const Icon = col.icon;
            const colProducts = PRODUCTS.filter(p => col.productIds.includes(p.id));

            return (
              <div
                key={col.id}
                className="rounded-3xl bg-[#0c0f17] border border-slate-800 p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden relative"
              >
                {/* Top Banner Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 pb-8 border-b border-slate-800">
                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase mb-2">
                      <Icon className="w-4 h-4" />
                      <span>{col.badge}</span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-black font-display text-white tracking-tight uppercase">
                      {col.title}
                    </h2>
                    <h3 className="text-sm font-mono text-slate-300 mt-1 font-semibold">
                      {col.subtitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-3 font-sans max-w-2xl leading-relaxed">
                      {col.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4 aspect-16/9 lg:aspect-4/3 rounded-2xl overflow-hidden border border-slate-800 bg-black">
                    <img
                      src={col.image}
                      alt={col.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.1] hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Collection Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {colProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={onSelectProduct}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
