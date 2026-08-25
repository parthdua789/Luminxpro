import React, { useState } from 'react';
import { ProductReview } from '../types';
import { Star, ShieldCheck, CheckCircle2, ThumbsUp, MessageSquare, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useShop } from '../context/ShopContext';

interface ReviewSectionProps {
  productId?: string;
  reviews?: ProductReview[];
}

const GLOBAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    author: 'Vikramaditya S.',
    bikeModel: 'Royal Enfield Himalayan 450 (2024)',
    rating: 5,
    date: 'August 12, 2026',
    title: 'Literally transformed my night rides in Spiti Valley.',
    comment: 'The 3000K amber mode sliced through freezing fog near Kunzum Pass like butter. The spot beam is so piercing I could see grazing yaks and black ice 350 meters ahead. Absolutely bulletproof build.',
    verifiedPurchase: true,
    helpfulCount: 48,
  },
  {
    id: 'rev-2',
    author: 'Rohan Deshmukh',
    bikeModel: 'KTM 390 Adventure SW',
    rating: 5,
    date: 'July 28, 2026',
    title: 'Cleanest horizontal cutoff on the market.',
    comment: 'Unlike cheap Chinese pod lights that blind oncoming trucks and cause high-beam retaliations, the LuminxPro optical cutoff keeps the light on the asphalt where it belongs. Zero glare, immense output.',
    verifiedPurchase: true,
    helpfulCount: 34,
  },
  {
    id: 'rev-3',
    author: 'Ananya Roy',
    bikeModel: 'Triumph Scrambler 400X',
    rating: 5,
    date: 'August 02, 2026',
    title: 'Plug and play harness was a 20-minute breeze.',
    comment: 'The waterproof relay harness is top-tier. Clean OEM style fuse, sealed relay, and the CNC handlebar switch looks like it came from the Triumph factory. Outstanding craftsmanship.',
    verifiedPurchase: true,
    helpfulCount: 29,
  },
  {
    id: 'rev-4',
    author: 'Harpreet Singh',
    bikeModel: 'Royal Enfield Interceptor 650',
    rating: 5,
    date: 'August 19, 2026',
    title: 'AeroMatrix headlight completely modernized the front end.',
    comment: 'Stock halogen on the 650 was like a dim candle. Dropped in the AeroMatrix 7-inch round headlight and the illumination is night and day. The electric blue DRL halo turns heads at every signal.',
    verifiedPurchase: true,
    helpfulCount: 19,
  },
];

export const ReviewSection: React.FC<ReviewSectionProps> = ({ productId, reviews = GLOBAL_REVIEWS }) => {
  const { addToast } = useShop();
  const [allReviews, setAllReviews] = useState<ProductReview[]>(reviews);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [helpfulLiked, setHelpfulLiked] = useState<{ [id: string]: boolean }>({});

  // Review Form state
  const [newAuthor, setNewAuthor] = useState('');
  const [newBike, setNewBike] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');

  const handleHelpful = (id: string) => {
    if (helpfulLiked[id]) return;
    setHelpfulLiked(prev => ({ ...prev, [id]: true }));
    setAllReviews(prev =>
      prev.map(r => (r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const added: ProductReview = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      bikeModel: newBike || 'Motorcycle Enthusiast',
      rating: newRating,
      date: 'Just now',
      title: newTitle || 'Verified Rider Review',
      comment: newComment,
      verifiedPurchase: true,
      helpfulCount: 0,
    };

    setAllReviews(prev => [added, ...prev]);
    setIsModalOpen(false);
    setNewAuthor('');
    setNewBike('');
    setNewTitle('');
    setNewComment('');
    addToast('success', 'Review Submitted', 'Thank you! Your verified rider review has been published.');
  };

  return (
    <section className="relative bg-[#07080c] py-20 sm:py-28 border-t border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              Rider Feedback & Field Reports
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight mt-2 uppercase">
              TESTED ON <span className="text-cyan-400">REAL ROADS</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 font-sans max-w-xl">
              From the highest Himalayan passes to coastal monsoon expressways, see what fellow riders have to say.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white font-mono font-bold text-xs tracking-wider transition-all shadow-lg hover:shadow-cyan-950/40"
          >
            <Plus className="w-4 h-4" />
            <span>WRITE A REVIEW</span>
          </button>
        </div>

        {/* Rating Breakdown Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-8 mb-12 items-center">
          <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-slate-800 pb-6 md:pb-0 md:pr-8">
            <div className="text-5xl sm:text-6xl font-black font-mono text-white">4.9</div>
            <div className="flex items-center justify-center md:justify-start gap-1 text-amber-400 my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <div className="text-xs font-mono text-slate-400">
              Based on 320+ Verified Rider Reviews
            </div>
          </div>

          <div className="md:col-span-8 space-y-2 text-xs font-mono">
            {[
              { stars: 5, pct: '94%' },
              { stars: 4, pct: '5%' },
              { stars: 3, pct: '1%' },
              { stars: 2, pct: '0%' },
              { stars: 1, pct: '0%' },
            ].map(row => (
              <div key={row.stars} className="flex items-center gap-3">
                <span className="w-12 text-slate-400">{row.stars} Stars</span>
                <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-sky-400 rounded-full"
                    style={{ width: row.pct }}
                  />
                </div>
                <span className="w-10 text-right text-slate-400">{row.pct}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allReviews.map(rev => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-[#0d1017] border border-slate-800/90 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Reviewer Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white font-display text-sm">{rev.author}</span>
                      {rev.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded-full border border-cyan-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Verified Rider</span>
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">
                      {rev.bikeModel}
                    </div>
                  </div>

                  <div className="flex items-center text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <h4 className="text-base font-bold text-slate-200 font-display mt-2">
                  "{rev.title}"
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 font-sans">
                  {rev.comment}
                </p>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
                <span>{rev.date}</span>
                <button
                  onClick={() => handleHelpful(rev.id)}
                  className={`flex items-center gap-1.5 transition-colors ${
                    helpfulLiked[rev.id] ? 'text-cyan-400' : 'hover:text-slate-300'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful ({rev.helpfulCount})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl bg-[#0d1017] border border-cyan-500/40 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-black font-display text-white">WRITE A RIDER REVIEW</h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={e => setNewAuthor(e.target.value)}
                    placeholder="e.g. Vikramaditya S."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Your Motorcycle Model</label>
                  <input
                    type="text"
                    value={newBike}
                    onChange={e => setNewBike(e.target.value)}
                    placeholder="e.g. KTM 390 Adventure (2024)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Star Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="p-1 text-amber-400 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-6 h-6 ${star <= newRating ? 'fill-amber-400' : 'text-slate-700'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Headline / Title</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="e.g. Best investment for night riding"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Your Review *</label>
                  <textarea
                    required
                    rows={4}
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    placeholder="Describe beam performance, build quality, and installation..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-sans focus:border-cyan-500 focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-mono text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
