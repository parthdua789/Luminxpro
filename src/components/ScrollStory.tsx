import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ShieldAlert, Sparkles, Hammer, ArrowRight } from 'lucide-react';

interface ScrollStoryProps {
  onShopNow: () => void;
}

const STORY_FRAMES = [
  {
    id: 1,
    eyebrow: 'OPTICAL REACH',
    title: 'SEE MORE.',
    headline: '450 Meters of Crystalline Road Illumination.',
    description: 'TIR collimator optical lenses focus 12,000 raw lumens into a razor-sharp beam down the highway, while wide 60° peripheral floodlights illuminate corner apexes, potholes, and gravel long before your front tire arrives.',
    statNumber: '450m',
    statLabel: 'Spot Beam Reach',
    image: '/src/assets/images/x_series_aux_light_1787636372473.jpg',
    glowColor: 'rgba(0, 210, 255, 0.4)',
    accentTag: '6000K Pure White',
    icon: Eye,
  },
  {
    id: 2,
    eyebrow: 'ROAD PRESENCE',
    title: 'BE SEEN.',
    headline: 'Unmistakable Stance That Demands Respect.',
    description: 'Modern traffic is filled with distracted drivers. LuminxPro signature electric-blue DRL halos and dynamic sequential pulse indicators establish high-contrast visibility, ensuring you command presence in every rearview mirror.',
    statNumber: '100%',
    statLabel: 'Daytime Stance',
    image: '/src/assets/images/matrix_led_headlight_1787636387303.jpg',
    glowColor: 'rgba(0, 210, 255, 0.5)',
    accentTag: 'Electric Blue DRL',
    icon: Sparkles,
  },
  {
    id: 3,
    eyebrow: 'WEATHER & SAFETY',
    title: 'RIDE WITH CONFIDENCE.',
    headline: 'Zero Fog Bounce-Back. DOT Road-Legal Cutoffs.',
    description: 'Targeted 3000K amber wavelength slices directly through dense fog, torrential monsoon rains, and mountain mists without the blinding white glare that bounces back from standard LED lights.',
    statNumber: '3000K',
    statLabel: 'Amber Penetration',
    image: '/src/assets/images/touring_adventure_night_1787636400887.jpg',
    glowColor: 'rgba(255, 170, 0, 0.45)',
    accentTag: 'Mist Slicing Amber',
    icon: ShieldAlert,
  },
  {
    id: 4,
    eyebrow: 'ENGINEERING MASTERY',
    title: 'BUILT FOR THE ROAD.',
    headline: 'Aerospace Billet CNC 6063 Aluminum.',
    description: 'Machined from solid aircraft-grade aluminum billets with active micro-fins that shed heat effortlessly. Submersible IP68 waterproof ratings and 15G anti-vibration damping engineered for the toughest terrain on earth.',
    statNumber: 'IP68',
    statLabel: 'Submersible Sealed',
    image: '/src/assets/images/dual_color_light_bar_1787636422756.jpg',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    accentTag: '15G Vibration Proof',
    icon: Hammer,
  },
];

export const ScrollStory: React.FC<ScrollStoryProps> = ({ onShopNow }) => {
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const currentFrame = STORY_FRAMES[activeFrameIndex];

  return (
    <section className="relative bg-[#07080c] py-24 sm:py-32 overflow-hidden border-t border-slate-900">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-950/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-4">
            <span>The LuminxPro Principle</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-white uppercase">
            ENGINEERED FOR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
              THE UNKNOWN NIGHT.
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mt-4 font-sans max-w-xl mx-auto">
            Experience how our precision optics, thermal engineering, and road-legal beam architecture transform every dark kilometer.
          </p>
        </div>

        {/* Step Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-w-4xl mx-auto mb-12">
          {STORY_FRAMES.map((frame, idx) => {
            const isActive = activeFrameIndex === idx;
            const Icon = frame.icon;
            return (
              <button
                key={frame.id}
                onClick={() => setActiveFrameIndex(idx)}
                className={`p-4 rounded-xl text-left border transition-all duration-300 relative overflow-hidden group ${
                  isActive
                    ? 'bg-slate-900/90 border-cyan-500/60 shadow-lg shadow-cyan-950/50'
                    : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono tracking-widest text-slate-400">
                    0{frame.id}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                </div>
                <div className={`text-base font-black font-display tracking-tight ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                  {frame.title}
                </div>
                {isActive && (
                  <motion.div
                    layoutId="storyTabHighlight"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-sky-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Story Stage Main Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#0d1017]/80 border border-slate-800/80 rounded-3xl p-6 sm:p-10 lg:p-14 backdrop-blur-xl shadow-2xl">
          {/* Left Visual Stage */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[340px] sm:min-h-[440px] rounded-2xl overflow-hidden bg-slate-950/80 border border-slate-800">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentFrame.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="relative w-full h-full min-h-[340px] sm:min-h-[440px] flex items-center justify-center p-6"
              >
                {/* Product / Light Visualization */}
                <img
                  src={currentFrame.image}
                  alt={currentFrame.headline}
                  referrerPolicy="no-referrer"
                  className="max-h-[380px] w-auto object-contain rounded-xl drop-shadow-2xl z-10"
                />

                {/* Dynamic Aura Glow */}
                <div
                  className="absolute inset-0 pointer-events-none blur-[80px] opacity-60 transition-all duration-700"
                  style={{ backgroundColor: currentFrame.glowColor }}
                />

                {/* Feature Spec Badge on Top Right */}
                <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-black/70 border border-cyan-500/40 text-cyan-300 font-mono text-xs backdrop-blur-md">
                  {currentFrame.accentTag}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Text & Story Progression */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentFrame.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.45 }}
              >
                <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                  {currentFrame.eyebrow}
                </span>

                <h3 className="text-3xl sm:text-4xl font-black font-display text-white mt-2 leading-tight">
                  {currentFrame.title}
                </h3>

                <h4 className="text-lg font-bold text-slate-200 mt-2 font-display">
                  {currentFrame.headline}
                </h4>

                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mt-4 font-sans">
                  {currentFrame.description}
                </p>

                {/* Key Metric Callout */}
                <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono text-cyan-400">
                      {currentFrame.statNumber}
                    </div>
                    <div className="text-xs text-slate-400 font-mono uppercase tracking-wider mt-0.5">
                      {currentFrame.statLabel}
                    </div>
                  </div>

                  <button
                    onClick={onShopNow}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/25"
                  >
                    <span>EXPLORE GEAR</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
