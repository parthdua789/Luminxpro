import React, { useState } from 'react';
import { Camera, Instagram, Sparkles, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useShop } from '../context/ShopContext';

export const CommunitySection: React.FC = () => {
  const { addToast } = useShop();
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [riderHandle, setRiderHandle] = useState('');
  const [riderBike, setRiderBike] = useState('');
  const [riderLocation, setRiderLocation] = useState('');

  const communityPosts = [
    {
      id: 1,
      image: '/src/assets/images/hero_superbike_night_1787636358906.jpg',
      handle: '@apex_rider_99',
      bike: 'Ducati Panigale V4',
      location: 'Western Ghats Pass',
      setup: 'Dual-Color Matrix Strip + X-Series Pods',
    },
    {
      id: 2,
      image: '/src/assets/images/touring_adventure_night_1787636400887.jpg',
      handle: '@himalayan_nomad',
      bike: 'Royal Enfield Himalayan 450',
      location: 'Kaza, Spiti Valley (-8°C)',
      setup: 'Vortex 3000K Selective Amber Pods',
    },
    {
      id: 3,
      image: '/src/assets/images/x_series_aux_light_1787636372473.jpg',
      handle: '@duke_racer_blr',
      bike: 'KTM 390 Duke 2024',
      location: 'Night Highway Trackway',
      setup: 'X-Series 12,000 LM Hyper-Spot',
    },
    {
      id: 4,
      image: '/src/assets/images/matrix_led_headlight_1787636387303.jpg',
      handle: '@classic_twins_india',
      bike: 'RE Interceptor 650 Custom',
      location: 'Mumbai Coastal Road',
      setup: 'AeroMatrix 7-Inch Multi-Projector',
    },
  ];

  const handleSubmitPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitModalOpen(false);
    setRiderHandle('');
    setRiderBike('');
    setRiderLocation('');
    addToast('success', 'Photo Submitted!', 'Thanks for sharing your ride. Our editorial team will feature your motorcycle on #LuminxPro.');
  };

  return (
    <section className="relative bg-[#07080c] py-24 sm:py-32 border-t border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase flex items-center gap-1.5">
              <Camera className="w-4 h-4" />
              #LUMINXPRO • LIGHT UP YOUR RIDE
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight mt-2 uppercase">
              THE RIDER <span className="text-cyan-400">COMMUNITY</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 font-sans max-w-xl">
              Tag <strong className="text-cyan-400">#LuminxPro</strong> on Instagram to be featured on our global gallery and win rider gear.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="px-5 py-3 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/25 flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>SHOW US YOUR RIDE</span>
            </button>
          </div>
        </div>

        {/* Community Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {communityPosts.map(post => (
            <div
              key={post.id}
              className="group relative rounded-2xl overflow-hidden aspect-4/5 bg-slate-950 border border-slate-800 shadow-xl"
            >
              <img
                src={post.image}
                alt={post.handle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-[0.85] contrast-[1.1]"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Post Metadata Card */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end transform transition-transform duration-300">
                <div className="flex items-center justify-between text-xs font-mono text-cyan-400 font-bold mb-1">
                  <span>{post.handle}</span>
                  <Instagram className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div className="text-sm font-bold text-white font-display">{post.bike}</div>
                <div className="text-[11px] font-mono text-slate-300 mt-0.5">{post.location}</div>
                <div className="mt-2 text-[10px] font-mono text-cyan-300 bg-cyan-950/70 border border-cyan-500/30 px-2 py-1 rounded-md backdrop-blur-sm truncate">
                  Setup: {post.setup}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Photo Modal */}
      <AnimatePresence>
        {isSubmitModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl bg-[#0d1017] border border-cyan-500/40 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-black font-display text-white">SUBMIT YOUR RIDE</h3>
                </div>
                <button
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitPhoto} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Instagram Handle *</label>
                  <input
                    type="text"
                    required
                    value={riderHandle}
                    onChange={e => setRiderHandle(e.target.value)}
                    placeholder="@your_handle"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Motorcycle Make & Model *</label>
                  <input
                    type="text"
                    required
                    value={riderBike}
                    onChange={e => setRiderBike(e.target.value)}
                    placeholder="e.g., KTM 390 ADV or Himalayan 450"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Riding Location / Route</label>
                  <input
                    type="text"
                    value={riderLocation}
                    onChange={e => setRiderLocation(e.target.value)}
                    placeholder="e.g., Ladakh Highway, Zoji La Pass"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div className="pt-3 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-mono text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
                  >
                    Submit Photo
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
