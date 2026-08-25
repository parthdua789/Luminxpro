import React from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';

interface WishlistPageProps {
  navigate: (path: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ navigate, onSelectProduct }) => {
  const { wishlist, moveToCart } = useShop();

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-slate-800/80 pb-6 mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1">
              <Heart className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
              <span>Saved Rider Hardware</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight uppercase">
              MY <span className="text-cyan-400">WISHLIST</span> ({wishlist.length})
            </h1>
          </div>

          {wishlist.length > 0 && (
            <button
              onClick={() => navigate('/shop')}
              className="text-xs font-mono text-cyan-400 hover:underline hidden sm:block"
            >
              Continue Shopping →
            </button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20 bg-[#0c0f17] border border-slate-800 rounded-3xl p-8 max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold font-display text-white">Your wishlist is empty</h3>
            <p className="text-xs text-slate-400 mt-2 font-sans max-w-sm mx-auto">
              Save your favorite auxiliary lights, headlights, and wiring kits while browsing the catalog.
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="mt-6 px-6 py-3 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider inline-flex items-center gap-2 hover:bg-cyan-300 transition-colors"
            >
              <span>EXPLORE LIGHTING CATALOG</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map(product => (
              <div key={product.id} className="relative">
                <ProductCard product={product} onSelect={onSelectProduct} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
