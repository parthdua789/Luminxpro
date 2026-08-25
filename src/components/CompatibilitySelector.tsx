import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { MOTORCYCLE_DATABASE, MOTORCYCLE_BRANDS, BRACKET_SIZES } from '../data/bikes';
import { MotorcycleModel } from '../types';
import { Bike, X, Check, Search, ShieldCheck, Plus, Trash2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CompatibilitySelector: React.FC = () => {
  const { 
    isBikeModalOpen, 
    setIsBikeModalOpen, 
    activeBike, 
    setActiveBike, 
    savedGarageBikes, 
    saveBikeToGarage, 
    removeBikeFromGarage 
  } = useShop();

  const [selectedBrand, setSelectedBrand] = useState<string>('Royal Enfield');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'browse' | 'garage'>('browse');

  if (!isBikeModalOpen) return null;

  // Filter models by brand & search
  const filteredModels = MOTORCYCLE_DATABASE.filter(bike => {
    const matchesBrand = selectedBrand === 'ALL' || bike.brand.toLowerCase() === selectedBrand.toLowerCase();
    const matchesQuery = searchQuery === '' || 
      bike.model.toLowerCase().includes(searchQuery.toLowerCase()) || 
      bike.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesQuery;
  });

  const handleSelectBike = (bike: MotorcycleModel) => {
    saveBikeToGarage(bike);
    setIsBikeModalOpen(false);
  };

  const handleClearFitment = () => {
    setActiveBike(null);
    setIsBikeModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl rounded-3xl bg-[#0d1017] border border-cyan-500/40 shadow-2xl shadow-cyan-950/60 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-[#080a0f]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Bike className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black font-display text-white uppercase tracking-tight">
                SELECT YOUR MOTORCYCLE
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Filter 100% guaranteed plug-&-play lighting and precision mounting brackets.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsBikeModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="px-6 pt-4 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('browse')}
              className={`pb-3 text-xs font-mono font-bold tracking-wider relative transition-colors ${
                activeTab === 'browse' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              BROWSE CATALOG
              {activeTab === 'browse' && (
                <motion.div
                  layoutId="bikeTabHighlight"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400"
                />
              )}
            </button>

            <button
              onClick={() => setActiveTab('garage')}
              className={`pb-3 text-xs font-mono font-bold tracking-wider relative transition-colors flex items-center gap-1.5 ${
                activeTab === 'garage' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              MY GARAGE ({savedGarageBikes.length})
              {activeTab === 'garage' && (
                <motion.div
                  layoutId="bikeTabHighlight"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400"
                />
              )}
            </button>
          </div>

          {activeBike && (
            <button
              onClick={handleClearFitment}
              className="text-[11px] font-mono text-rose-400 hover:underline pb-3"
            >
              Clear Active Fitment
            </button>
          )}
        </div>

        {/* Tab 1: Browse Models */}
        {activeTab === 'browse' && (
          <div className="p-6 flex-1 overflow-y-auto space-y-5">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search model (e.g., Himalayan 450, Duke 390, Interceptor)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs font-mono focus:border-cyan-500 focus:outline-none"
              />
            </div>

            {/* Brand Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              <button
                onClick={() => setSelectedBrand('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap transition-all ${
                  selectedBrand === 'ALL'
                    ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                ALL BRANDS
              </button>
              {MOTORCYCLE_BRANDS.map(brand => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap transition-all ${
                    selectedBrand === brand
                      ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                      : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>

            {/* Models Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredModels.map((bike, idx) => {
                const isCurrentActive = activeBike?.brand === bike.brand && activeBike?.model === bike.model;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectBike(bike)}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all group ${
                      isCurrentActive
                        ? 'bg-cyan-950/40 border-cyan-400 text-white'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono text-cyan-400 font-semibold">{bike.brand}</div>
                      <div className="text-sm font-bold text-white font-display mt-0.5">{bike.model}</div>
                      <div className="text-[11px] font-mono text-slate-400 mt-1">
                        Mount: {bike.bracketSize} • {bike.statorCapacity || bike.years || '12V DC'}
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-800 group-hover:bg-cyan-400 group-hover:text-black transition-colors shrink-0">
                      {isCurrentActive ? (
                        <Check className="w-4 h-4 text-cyan-400 group-hover:text-black" />
                      ) : (
                        <Plus className="w-4 h-4 text-slate-400 group-hover:text-black" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Saved Garage */}
        {activeTab === 'garage' && (
          <div className="p-6 flex-1 overflow-y-auto space-y-4">
            {savedGarageBikes.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Bike className="w-10 h-10 mx-auto text-slate-600 mb-2" />
                <p className="font-mono text-xs">No motorcycles saved in your garage yet.</p>
                <button
                  onClick={() => setActiveTab('browse')}
                  className="mt-3 px-4 py-2 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs"
                >
                  Browse & Add Motorcycle
                </button>
              </div>
            ) : (
              savedGarageBikes.map((bike, idx) => {
                const isCurrentActive = activeBike?.brand === bike.brand && activeBike?.model === bike.model;
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                      isCurrentActive
                        ? 'bg-cyan-950/40 border-cyan-400'
                        : 'bg-slate-900/60 border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-cyan-400">{bike.brand}</span>
                        {isCurrentActive && (
                          <span className="px-2 py-0.5 rounded-full bg-cyan-400 text-black font-mono text-[9px] font-black uppercase">
                            Active Bike
                          </span>
                        )}
                      </div>
                      <div className="text-base font-bold text-white font-display mt-0.5">{bike.model}</div>
                      <div className="text-xs font-mono text-slate-400 mt-1">
                        Mounts: {bike.bracketSize} • Power: {bike.statorCapacity}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isCurrentActive && (
                        <button
                          onClick={() => {
                            setActiveBike(bike);
                            setIsBikeModalOpen(false);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-mono font-bold text-xs hover:bg-cyan-300"
                        >
                          Select
                        </button>
                      )}
                      <button
                        onClick={() => removeBikeFromGarage(bike.brand, bike.model)}
                        className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                        title="Remove from garage"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Modal Footer Info */}
        <div className="p-4 bg-[#080a0f] border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Guaranteed OEM fitment or full free return</span>
          </div>
          <button
            onClick={() => setIsBikeModalOpen(false)}
            className="text-slate-300 hover:text-white font-bold"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
};
