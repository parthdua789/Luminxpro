import React, { useState } from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Star, ShoppingBag, Heart, Check, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const { addToCart, toggleWishlist, isInWishlist, checkFitment, activeBike } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const isFav = isInWishlist(product.id);
  const fitment = checkFitment(product.id, activeBike);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 2000);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const primaryImage = product.images[0] || '/src/assets/images/x_series_aux_light_1787636372473.jpg';
  const secondaryImage = product.images[1] || primaryImage;

  return (
    <div
      onClick={() => onSelect(product.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col justify-between rounded-2xl bg-[#0d1017] border border-slate-800/90 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-cyan-950/30 hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      {/* Top Media Container */}
      <div className="relative aspect-4/3 bg-[#080a0f] overflow-hidden flex items-center justify-center p-4">
        {/* Product Images with Hover Crossfade */}
        <img
          src={isHovered ? secondaryImage : primaryImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {/* Ambient Halo on Hover */}
        <div className="absolute inset-0 bg-radial-vignette opacity-70 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-cyan-400/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Badges Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-400 text-black font-mono font-extrabold text-[10px] tracking-wider uppercase shadow-md shadow-cyan-500/30">
              {product.badge}
            </span>
          )}
          {product.discount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 font-mono font-bold text-[10px]">
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button Top Right */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
            isFav
              ? 'bg-rose-950/80 border border-rose-500/60 text-rose-400'
              : 'bg-black/60 border border-slate-700/80 text-slate-300 hover:text-white hover:border-slate-500'
          }`}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-400' : ''}`} />
        </button>

        {/* Category & Beam Chip Bottom Left */}
        <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md bg-black/70 border border-slate-800 text-slate-300 font-mono text-[9px] tracking-wider uppercase backdrop-blur-sm">
            {product.category}
          </span>
          {product.specs?.lumenOutput && product.specs.lumenOutput !== 'N/A' && (
            <span className="px-2 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-[9px] font-bold">
              {product.specs.lumenOutput.split(' ')[0]} LM
            </span>
          )}
        </div>
      </div>

      {/* Content Bottom Area */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-2 mb-1.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
            </div>
            <span className="text-xs font-mono font-bold text-slate-200">{product.rating}</span>
            <span className="text-[11px] font-mono text-slate-500">({product.reviewCount})</span>
          </div>

          {/* Title & Subtitle */}
          <h3 className="text-base font-bold font-display text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-snug">
            {product.tagline || product.subtitle}
          </p>

          {/* Active Motorcycle Fitment Tag if Bike Selected */}
          {activeBike && (
            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-1 rounded-md border border-cyan-500/20">
              <ShieldCheck className="w-3 h-3 shrink-0" />
              <span className="truncate">{fitment.note}</span>
            </div>
          )}
        </div>

        {/* Price and Add to Cart Button */}
        <div className="mt-4 pt-3.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold font-mono text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-mono text-slate-500 line-through">
                ₹{product.mrp.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="text-[10px] font-mono text-emerald-400">In Stock</div>
          </div>

          <button
            onClick={handleQuickAdd}
            className={`px-3 py-2 rounded-xl font-mono text-xs font-bold tracking-wider flex items-center gap-1.5 transition-all ${
              isAddedRecently
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                : 'bg-slate-900 border border-cyan-500/40 hover:bg-cyan-400 hover:text-black text-cyan-300 shadow-md hover:shadow-cyan-500/25'
            }`}
            title="Quick Add to Cart"
          >
            {isAddedRecently ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">ADDED</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>ADD</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
