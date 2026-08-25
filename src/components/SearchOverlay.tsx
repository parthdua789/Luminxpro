import React, { useState, useEffect, useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { Search, X, Star, ArrowRight, Sparkles, Bike } from 'lucide-react';
import { motion } from 'motion/react';

interface SearchOverlayProps {
  onSelectProduct: (id: string) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ onSelectProduct }) => {
  const { isSearchOpen, setIsSearchOpen } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const quickTags = [
    'Dual-Beam Pods',
    'Amber Fog Light',
    '7-Inch Headlight',
    'Himalayan 450',
    'KTM 390',
    'Relay Wiring Harness',
    'Handlebar Mount',
    'Pulse Indicators',
  ];

  const searchResults = query.trim() === '' ? [] : PRODUCTS.filter(p => {
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.beamType && p.beamType.toLowerCase().includes(q)) ||
      (p.specs?.beamType && p.specs.beamType.toLowerCase().includes(q)) ||
      p.compatibleBikes.some(b => b.toLowerCase().includes(q))
    );
  });

  const handleSelect = (id: string) => {
    setIsSearchOpen(false);
    onSelectProduct(id);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex flex-col items-center pt-16 sm:pt-24 px-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10 }}
        className="w-full max-w-3xl"
      >
        {/* Search Bar Input */}
        <div className="relative flex items-center rounded-2xl bg-[#0e121c] border border-cyan-500/50 shadow-2xl shadow-cyan-950/60 p-2 sm:p-3">
          <Search className="w-6 h-6 text-cyan-400 ml-3 mr-2 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search lights, brackets, beam types, or bike models..."
            className="w-full bg-transparent text-white placeholder-slate-500 text-base sm:text-lg font-mono focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="ml-2 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-mono text-xs"
          >
            ESC
          </button>
        </div>

        {/* Quick Tag Suggestion Chips */}
        {query.trim() === '' && (
          <div className="mt-8">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
              Popular Searches & Categories:
            </div>
            <div className="flex flex-wrap gap-2">
              {quickTags.map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(tag)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-300 font-mono text-xs transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Featured Lighting Quick Links */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                onClick={() => handleSelect('x-series-aux')}
                className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 cursor-pointer flex items-center gap-4 transition-all"
              >
                <img
                  src="/src/assets/images/x_series_aux_light_1787636372473.jpg"
                  alt="X-Series"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-contain bg-black p-1"
                />
                <div>
                  <div className="text-xs font-mono text-cyan-400 font-bold">BEST SELLER</div>
                  <div className="text-sm font-bold text-white font-display">X-Series Dual-Beam Pods</div>
                  <div className="text-xs text-slate-400 font-mono">12,000 LM • Dual Color</div>
                </div>
              </div>

              <div
                onClick={() => handleSelect('vortex-fog')}
                className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 cursor-pointer flex items-center gap-4 transition-all"
              >
                <img
                  src="/src/assets/images/touring_adventure_night_1787636400887.jpg"
                  alt="Vortex"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-contain bg-black p-1"
                />
                <div>
                  <div className="text-xs font-mono text-amber-400 font-bold">FOG SPECIALIST</div>
                  <div className="text-sm font-bold text-white font-display">Vortex High-Penetration Fog</div>
                  <div className="text-xs text-slate-400 font-mono">3000K Selective Amber</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Live Search Results */}
        {query.trim() !== '' && (
          <div className="mt-6 space-y-3 pb-16">
            <div className="text-xs font-mono text-slate-400 uppercase">
              Found {searchResults.length} {searchResults.length === 1 ? 'match' : 'matches'} for "{query}":
            </div>

            {searchResults.length === 0 ? (
              <div className="text-center py-16 text-slate-400 font-mono text-sm bg-slate-900/40 rounded-2xl border border-slate-800 p-8">
                <p>No products found matching "{query}".</p>
                <p className="text-xs text-slate-500 mt-1">Try searching for "headlight", "pod", "harness", or "Himalayan".</p>
              </div>
            ) : (
              searchResults.map(product => (
                <div
                  key={product.id}
                  onClick={() => handleSelect(product.id)}
                  className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 cursor-pointer flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-contain bg-black p-1 border border-slate-800"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
                          {product.category}
                        </span>
                        <div className="flex items-center text-amber-400 text-xs">
                          <Star className="w-3 h-3 fill-amber-400 inline mr-1" />
                          <span>{product.rating}</span>
                        </div>
                      </div>
                      <h4 className="text-base font-bold text-white font-display group-hover:text-cyan-300 transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        {product.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-lg font-extrabold font-mono text-white">
                      ₹{product.price.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs font-mono text-emerald-400">In Stock</div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};
