import React, { useState, useMemo } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { MOTORCYCLE_DATABASE, MOTORCYCLE_BRANDS } from '../data/bikes';
import { ProductCard } from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { 
  Filter, 
  Search, 
  SlidersHorizontal, 
  X, 
  Bike, 
  Check, 
  Sparkles, 
  RotateCcw,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShopPageProps {
  onSelectProduct: (productId: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ onSelectProduct }) => {
  const { activeBike, setActiveBike, setIsBikeModalOpen } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedBeamType, setSelectedBeamType] = useState<string>('ALL');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const beamTypes = [
    'ALL',
    'Dual-Beam (Spot 6000K + Amber Fog 3000K)',
    'Selective Amber Fog (3000K)',
    'Multi-Projector Matrix (6000K Spot + Flood)',
    'Daytime Running Light (DRL)',
  ];

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      // Category filter
      if (selectedCategory !== 'ALL' && p.category !== selectedCategory) {
        return false;
      }

      // Beam type filter
      if (selectedBeamType !== 'ALL') {
        const matchesBeam = (p.beamType && p.beamType.includes(selectedBeamType)) ||
          (p.specs?.beamType && p.specs.beamType.toLowerCase().includes(selectedBeamType.split(' ')[0].toLowerCase()));
        if (!matchesBeam) return false;
      }

      // Price filter
      if (selectedPriceRange === 'under-2000' && p.price >= 2000) return false;
      if (selectedPriceRange === '2000-5000' && (p.price < 2000 || p.price > 5000)) return false;
      if (selectedPriceRange === 'above-5000' && p.price <= 5000) return false;

      // Search Query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesTag = p.tagline?.toLowerCase().includes(q);
        const matchesCategory = p.category.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesTag && !matchesCategory) return false;
      }

      // Motorcycle Fitment Filter
      if (activeBike) {
        if (p.category === 'Electrical Accessories' || p.category === 'Mounting Accessories') {
          return true;
        }
        if (activeBike.recommendedProducts.includes(p.id)) return true;
        // Headlights on 7-inch bucket
        if (p.category === 'LED Headlights') {
          return activeBike.bracketSize.includes('7-inch Bucket') || activeBike.model.includes('Interceptor') || activeBike.model.includes('Classic') || activeBike.model.includes('Bonneville');
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return b.discount - a.discount;
      return 0; // featured
    });
  }, [selectedCategory, selectedBeamType, selectedPriceRange, searchQuery, activeBike, sortBy]);

  const activeFiltersCount = (selectedCategory !== 'ALL' ? 1 : 0) +
    (selectedBeamType !== 'ALL' ? 1 : 0) +
    (selectedPriceRange !== 'ALL' ? 1 : 0) +
    (activeBike ? 1 : 0) +
    (searchQuery ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedCategory('ALL');
    setSelectedBeamType('ALL');
    setSelectedPriceRange('ALL');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-slate-800/80 pb-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-2">
                <Zap className="w-3.5 h-3.5" />
                <span>Performance Lighting Catalog</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight uppercase">
                SHOP ALL <span className="text-cyan-400">HARDWARE</span>
              </h1>
              <p className="text-slate-400 text-sm mt-1 font-sans">
                Showing {filteredProducts.length} high-intensity lighting systems & wiring kits.
              </p>
            </div>

            {/* Motorcycle Fitment Status Banner */}
            <div className="flex items-center gap-3 bg-[#0d1017] p-3 rounded-2xl border border-slate-800">
              <Bike className={`w-6 h-6 ${activeBike ? 'text-cyan-400' : 'text-slate-500'}`} />
              <div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">
                  {activeBike ? 'Filtered Fitment For' : 'Global Fitment Mode'}
                </div>
                <div className="text-xs font-bold text-white font-display">
                  {activeBike ? `${activeBike.brand} ${activeBike.model}` : 'All Motorcycles (Universal)'}
                </div>
              </div>
              <button
                onClick={() => setIsBikeModalOpen(true)}
                className="ml-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono text-xs font-bold transition-colors"
              >
                {activeBike ? 'Change' : 'Select Bike'}
              </button>
              {activeBike && (
                <button
                  onClick={() => setActiveBike(null)}
                  className="p-1 text-slate-500 hover:text-rose-400"
                  title="Clear bike filter"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Search & Sort Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#0c0f17] p-4 rounded-2xl border border-slate-800">
          {/* Search Input */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by product name, beam, or bracket size..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-2 text-xs font-mono"
            >
              <Filter className="w-4 h-4 text-cyan-400" />
              <span>Filters ({activeFiltersCount})</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-400 hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white font-mono text-xs focus:border-cyan-500 focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured Hardware</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips Bar */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-mono text-slate-400">Active Filters:</span>
            {selectedCategory !== 'ALL' && (
              <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center gap-1.5">
                Category: {selectedCategory}
                <button onClick={() => setSelectedCategory('ALL')}>
                  <X className="w-3 h-3 hover:text-white" />
                </button>
              </span>
            )}
            {selectedBeamType !== 'ALL' && (
              <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center gap-1.5">
                Beam: {selectedBeamType.split(' ')[0]}
                <button onClick={() => setSelectedBeamType('ALL')}>
                  <X className="w-3 h-3 hover:text-white" />
                </button>
              </span>
            )}
            {selectedPriceRange !== 'ALL' && (
              <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center gap-1.5">
                Price: {selectedPriceRange}
                <button onClick={() => setSelectedPriceRange('ALL')}>
                  <X className="w-3 h-3 hover:text-white" />
                </button>
              </span>
            )}
            {activeBike && (
              <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono text-xs flex items-center gap-1.5">
                Bike: {activeBike.model}
                <button onClick={() => setActiveBike(null)}>
                  <X className="w-3 h-3 hover:text-white" />
                </button>
              </span>
            )}

            <button
              onClick={resetAllFilters}
              className="text-xs font-mono text-rose-400 hover:underline flex items-center gap-1 ml-2"
            >
              <RotateCcw className="w-3 h-3" />
              Reset All
            </button>
          </div>
        )}

        {/* Main Shop Grid & Desktop Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Left Filter Sidebar */}
          <div className="hidden lg:block space-y-6 bg-[#0c0f17] p-6 rounded-3xl border border-slate-800 h-fit">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-xs font-mono font-bold tracking-wider uppercase text-cyan-400 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                FILTER CATALOG
              </h3>
              {activeFiltersCount > 0 && (
                <button onClick={resetAllFilters} className="text-[10px] font-mono text-slate-400 hover:text-white">
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-mono text-slate-300 font-bold mb-3 uppercase tracking-wider">
                Product Category
              </label>
              <div className="space-y-1.5">
                {['ALL', ...PRODUCT_CATEGORIES].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-all flex items-center justify-between ${
                      selectedCategory === cat
                        ? 'bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="border-t border-slate-800/80 pt-5">
              <label className="block text-xs font-mono text-slate-300 font-bold mb-3 uppercase tracking-wider">
                Price Range
              </label>
              <div className="space-y-1.5">
                {[
                  { id: 'ALL', label: 'All Prices' },
                  { id: 'under-2000', label: 'Under ₹2,000' },
                  { id: '2000-5000', label: '₹2,000 – ₹5,000' },
                  { id: 'above-5000', label: '₹5,000 and Above' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedPriceRange(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-all flex items-center justify-between ${
                      selectedPriceRange === item.id
                        ? 'bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {selectedPriceRange === item.id && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Beam Type Filter */}
            <div className="border-t border-slate-800/80 pt-5">
              <label className="block text-xs font-mono text-slate-300 font-bold mb-3 uppercase tracking-wider">
                Beam Technology
              </label>
              <div className="space-y-1.5">
                {beamTypes.map(beam => (
                  <button
                    key={beam}
                    onClick={() => setSelectedBeamType(beam)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-all flex items-center justify-between ${
                      selectedBeamType === beam
                        ? 'bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                    }`}
                  >
                    <span className="truncate">{beam.split('(')[0]}</span>
                    {selectedBeamType === beam && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 ml-1" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-[#0c0f17] border border-slate-800 rounded-3xl p-8">
                <Sparkles className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white font-display">No lights matched your exact filter</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto font-sans">
                  Try clearing your motorcycle model or selecting "All Prices" to see universal lights.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="mt-6 px-6 py-3 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider"
                >
                  RESET ALL FILTERS
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={onSelectProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
