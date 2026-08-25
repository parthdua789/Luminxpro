import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import { Sparkles, Bike, MapPin, Compass, ArrowRight, CheckCircle2, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductFinderProps {
  onSelectProduct: (productId: string) => void;
}

export const ProductFinder: React.FC<ProductFinderProps> = ({ onSelectProduct }) => {
  const { addToCart } = useShop();

  const [step, setStep] = useState<number>(1);
  const [bikeType, setBikeType] = useState<string>('adv');
  const [terrain, setTerrain] = useState<string>('highway');
  const [goal, setGoal] = useState<string>('distance');
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(PRODUCTS[0]);

  const handleComputeRecommendation = (b = bikeType, t = terrain, g = goal) => {
    let matchedId = 'x-series-aux';

    if (t === 'fog' || g === 'fog') {
      matchedId = 'vortex-fog';
    } else if (b === 'classic' || g === 'style') {
      matchedId = 'aeromatrix-7inch';
    } else if (b === 'sport' || g === 'stealth') {
      matchedId = 'phantom-lightbar';
    } else if (g === 'signals') {
      matchedId = 'apex-pulse-indicators';
    } else {
      matchedId = 'x-series-aux';
    }

    const prod = PRODUCTS.find(p => p.id === matchedId) || PRODUCTS[0];
    setRecommendedProduct(prod);
    setStep(4);
  };

  return (
    <section className="relative bg-[#07080c] py-20 sm:py-28 border-t border-slate-900 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Card Box */}
        <div className="rounded-3xl bg-gradient-to-b from-[#0e121c] to-[#090b11] border border-cyan-500/30 p-6 sm:p-10 lg:p-12 shadow-2xl shadow-cyan-950/30 relative overflow-hidden">
          {/* Top Gradient Beam */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Optical Fitment Advisor</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-display text-white tracking-tight uppercase">
              NOT SURE WHICH LIGHT YOU NEED?
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-2 font-sans">
              Answer 3 quick riding questions and get an instant custom optical recommendation.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3, 4].map(s => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step === s
                    ? 'w-10 bg-cyan-400'
                    : step > s
                    ? 'w-6 bg-cyan-900'
                    : 'w-4 bg-slate-800'
                }`}
              />
            ))}
          </div>

          {/* Step 1: Bike Type */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-center text-lg font-bold font-display text-white">
                Step 1: What type of motorcycle do you ride?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'adv', label: 'Adventure / Dual-Sport', desc: 'Himalayan, KTM ADV, BMW GS, Versys' },
                  { id: 'sport', label: 'Naked / Sport Streetfighter', desc: 'Duke, MT-15/07, Ninja, Z900, Speed 400' },
                  { id: 'classic', label: 'Modern Classic / Cruiser', desc: 'Interceptor 650, Classic 350, Bonneville' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setBikeType(item.id);
                      setStep(2);
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      bikeType === item.id
                        ? 'bg-cyan-950/50 border-cyan-400 text-white shadow-lg shadow-cyan-950/50'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-900'
                    }`}
                  >
                    <Bike className="w-6 h-6 text-cyan-400 mb-3" />
                    <div className="font-bold text-sm font-display text-white">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-1 font-sans">{item.desc}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Riding Terrain */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-center text-lg font-bold font-display text-white">
                Step 2: Where do you ride most often after dark?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'highway', label: 'Unlit Highways & Fast Roads', desc: 'Long distance, high-speed night touring' },
                  { id: 'fog', label: 'Heavy Fog, Mist & Monsoons', desc: 'High altitude mountain passes and rain' },
                  { id: 'city', label: 'Urban Streets & Night City', desc: 'Traffic commutes and street presence' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setTerrain(item.id);
                      setStep(3);
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      terrain === item.id
                        ? 'bg-cyan-950/50 border-cyan-400 text-white shadow-lg shadow-cyan-950/50'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-900'
                    }`}
                  >
                    <Compass className="w-6 h-6 text-cyan-400 mb-3" />
                    <div className="font-bold text-sm font-display text-white">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-1 font-sans">{item.desc}</div>
                  </button>
                ))}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-mono text-slate-400 hover:text-white"
                >
                  ← Back to Step 1
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Top Priority */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-center text-lg font-bold font-display text-white">
                Step 3: What is your primary lighting requirement?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'distance', label: 'Maximum 450M Long-Range Spot', desc: 'Piercing distance down straightaways' },
                  { id: 'fog', label: 'Zero-Glare 3000K Amber Carpet', desc: 'Wide coverage under rain and thick fog' },
                  { id: 'style', label: 'Signature Halo DRL & Cutoff Upgrade', desc: 'Front fascia modern projector conversion' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setGoal(item.id);
                      handleComputeRecommendation(bikeType, terrain, item.id);
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      goal === item.id
                        ? 'bg-cyan-950/50 border-cyan-400 text-white shadow-lg shadow-cyan-950/50'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-900'
                    }`}
                  >
                    <Sparkles className="w-6 h-6 text-cyan-400 mb-3" />
                    <div className="font-bold text-sm font-display text-white">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-1 font-sans">{item.desc}</div>
                  </button>
                ))}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => setStep(2)}
                  className="text-xs font-mono text-slate-400 hover:text-white"
                >
                  ← Back to Step 2
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Recommended Result */}
          {step === 4 && recommendedProduct && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-2xl bg-[#090c13] border border-cyan-500/50"
            >
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider mb-3">
                <CheckCircle2 className="w-4 h-4" />
                <span>Recommended Optical Match For Your Riding Style</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 aspect-4/3 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center p-3">
                  <img
                    src={recommendedProduct.images[0]}
                    alt={recommendedProduct.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full object-contain"
                  />
                </div>

                <div className="md:col-span-8 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-extrabold font-display text-white">
                      {recommendedProduct.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 font-sans">
                      {recommendedProduct.tagline}
                    </p>

                    <div className="mt-3 flex items-baseline gap-3">
                      <span className="text-2xl font-black font-mono text-white">
                        ₹{recommendedProduct.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm font-mono text-slate-500 line-through">
                        ₹{recommendedProduct.mrp.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-mono text-emerald-400 font-bold">
                        {recommendedProduct.discount}% OFF
                      </span>
                    </div>

                    <div className="mt-3 text-xs font-mono text-cyan-300">
                      Specs: {recommendedProduct.specs.lumenOutput} • {recommendedProduct.specs.waterproofRating} • {recommendedProduct.specs.warranty}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => addToCart(recommendedProduct, 1)}
                      className="py-3 px-6 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider flex items-center gap-2 hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/25"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD TO CART • ₹{recommendedProduct.price.toLocaleString('en-IN')}</span>
                    </button>

                    <button
                      onClick={() => onSelectProduct(recommendedProduct.id)}
                      className="py-3 px-5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-white font-mono text-xs"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => setStep(1)}
                      className="text-xs font-mono text-slate-400 hover:text-white underline ml-auto"
                    >
                      Retake Quiz
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
