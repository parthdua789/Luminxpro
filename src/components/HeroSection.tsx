import React, { useState } from 'react';
import { ArrowRight, Zap, Shield, Eye, Flame, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onShopClick: () => void;
  onExploreClick: () => void;
}

type LightBeamMode = 'spot' | 'fog' | 'combo';

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopClick, onExploreClick }) => {
  const [activeBeam, setActiveBeam] = useState<LightBeamMode>('combo');

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#07080c] pt-24 pb-12">
      {/* Background Cinematic Motorcycle Visual with Dynamic Lighting Beams */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <motion.img
          src="/src/assets/images/hero_superbike_night_1787636358906.jpg"
          alt="LuminxPro Night Superbike with Auxiliary Lighting"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.78] contrast-[1.12]"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />

        {/* Dynamic Volumetric Beam Simulation based on activeBeam state */}
        {activeBeam === 'combo' && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-cyan-950/20 to-transparent mix-blend-screen opacity-90 transition-opacity duration-700 pointer-events-none">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-400/20 rounded-full blur-[120px] animate-pulse-subtle" />
            <div className="absolute top-1/2 left-1/4 w-[500px] h-[250px] bg-amber-400/15 rounded-full blur-[100px]" />
          </div>
        )}

        {activeBeam === 'spot' && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-sky-950/25 to-transparent mix-blend-screen opacity-95 transition-opacity duration-700 pointer-events-none">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-sky-300/25 rounded-full blur-[100px]" />
          </div>
        )}

        {activeBeam === 'fog' && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-amber-950/30 to-transparent mix-blend-screen opacity-90 transition-opacity duration-700 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-amber-500/25 rounded-full blur-[120px]" />
          </div>
        )}

        {/* Dark Cinematic Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080c]/90 via-[#07080c]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#07080c] to-transparent" />
      </div>

      {/* Tech Grid Lines */}
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono tracking-widest uppercase mb-6 backdrop-blur-md shadow-lg shadow-cyan-950/40"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Next-Gen Optical Projector Systems</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black font-display tracking-tight text-white leading-[0.95] mb-6 uppercase"
          >
            LIGHT UP <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
              YOUR RIDE.
            </span>
          </motion.h1>

          {/* Supporting Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="text-lg sm:text-2xl text-slate-300 font-normal leading-relaxed max-w-2xl mb-8"
          >
            Premium motorcycle lighting engineered for riders who refuse to blend in. Laser-sharp cutoffs, military-spec thermal cooling, and unmatched night penetration.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
          >
            <button
              onClick={onShopClick}
              className="relative group px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-black font-extrabold font-mono tracking-wider text-sm flex items-center justify-center gap-3 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              id="hero-cta-shop"
            >
              <span>SHOP LIGHTS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                <div className="w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000" />
              </div>
            </button>

            <button
              onClick={onExploreClick}
              className="px-8 py-4 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyan-500 text-white font-bold font-mono tracking-wider text-sm flex items-center justify-center gap-2 backdrop-blur-md hover:bg-slate-800 transition-all"
              id="hero-cta-collections"
            >
              <span>EXPLORE COLLECTIONS</span>
            </button>
          </motion.div>

          {/* Interactive Beam Mode Preview Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="p-3 rounded-2xl bg-[#0e121c]/85 border border-slate-800/80 backdrop-blur-xl max-w-xl"
          >
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-cyan-400" />
                Live Optical Beam Simulator:
              </span>
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
                {activeBeam === 'combo' && '12,000 LM • Combo Output'}
                {activeBeam === 'spot' && '6,000K • 450M Hyper-Spot'}
                {activeBeam === 'fog' && '3,000K • Mist Piercing Amber'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setActiveBeam('combo')}
                className={`py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                  activeBeam === 'combo'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-md shadow-cyan-500/30'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                DUAL COMBO
              </button>
              <button
                onClick={() => setActiveBeam('spot')}
                className={`py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                  activeBeam === 'spot'
                    ? 'bg-sky-400 text-black shadow-md shadow-sky-400/30'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                6000K SPOT
              </button>
              <button
                onClick={() => setActiveBeam('fog')}
                className={`py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                  activeBeam === 'fog'
                    ? 'bg-amber-400 text-black shadow-md shadow-amber-400/30'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                3000K AMBER
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Specs Strip & Scroll Prompt */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 border-t border-slate-800/80 pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold font-mono text-white">12,000 LM</div>
              <div className="text-xs text-slate-400 font-sans">Dual Pod Output</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold font-mono text-white">450 METERS</div>
              <div className="text-xs text-slate-400 font-sans">Laser Spot Throw</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold font-mono text-white">IP68 WATERPROOF</div>
              <div className="text-xs text-slate-400 font-sans">Submersible Seal</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold font-mono text-white">6063 T6 ALLOY</div>
              <div className="text-xs text-slate-400 font-sans">Billet CNC Casing</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex items-center justify-center mt-6">
          <div className="flex flex-col items-center gap-1 text-slate-500 hover:text-cyan-400 transition-colors">
            <span className="text-[10px] font-mono tracking-widest uppercase">Scroll to Discover</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};
