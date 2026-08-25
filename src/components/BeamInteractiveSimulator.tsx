import React, { useState } from 'react';
import { Eye, Zap, AlertTriangle, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface BeamSimulatorProps {
  onShopLights: () => void;
}

type LightSetup = 'stock' | 'cheap-led' | 'luminxpro';
type Environment = 'canyon' | 'fog' | 'highway';

export const BeamInteractiveSimulator: React.FC<BeamSimulatorProps> = ({ onShopLights }) => {
  const [setup, setSetup] = useState<LightSetup>('luminxpro');
  const [environment, setEnvironment] = useState<Environment>('canyon');

  return (
    <section className="relative bg-[#07080c] py-24 sm:py-32 border-t border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
            Interactive Night Beam Visualizer
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight mt-2 uppercase">
            SEE THE ROAD <span className="text-cyan-400">DIFFERENTLY</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 font-sans max-w-xl mx-auto">
            Compare factory stock lighting against the LuminxPro optical projector system under extreme real-world riding conditions.
          </p>
        </div>

        {/* Simulator Control Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#0d1017] p-3 rounded-2xl border border-slate-800 mb-8 max-w-4xl mx-auto">
          {/* Light Setup Selector */}
          <div className="flex items-center gap-1.5 w-full md:w-auto">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider hidden sm:inline mr-2">
              Lighting:
            </span>
            <button
              onClick={() => setSetup('stock')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                setup === 'stock'
                  ? 'bg-amber-900/60 border border-amber-500/50 text-amber-300 shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Factory Halogen (35W)
            </button>
            <button
              onClick={() => setSetup('cheap-led')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                setup === 'cheap-led'
                  ? 'bg-slate-800 border border-slate-600 text-slate-200 shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Generic LED (Unfocused)
            </button>
            <button
              onClick={() => setSetup('luminxpro')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                setup === 'luminxpro'
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              LuminxPro Dual-Beam (60W)
            </button>
          </div>

          {/* Environment Selector */}
          <div className="flex items-center gap-1.5 w-full md:w-auto justify-end">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider hidden sm:inline mr-2">
              Condition:
            </span>
            <button
              onClick={() => setEnvironment('canyon')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                environment === 'canyon' ? 'bg-slate-800 text-cyan-400 border border-cyan-500/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              Twisty Canyon
            </button>
            <button
              onClick={() => setEnvironment('fog')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                environment === 'fog' ? 'bg-slate-800 text-amber-400 border border-amber-500/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              Dense Fog
            </button>
            <button
              onClick={() => setEnvironment('highway')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                environment === 'highway' ? 'bg-slate-800 text-sky-400 border border-sky-500/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              Highway Night
            </button>
          </div>
        </div>

        {/* Viewport Display */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 aspect-16/9 max-h-[540px] bg-black shadow-2xl flex items-center justify-center">
          {/* Base Road Imagery */}
          <img
            src="/src/assets/images/hero_superbike_night_1787636358906.jpg"
            alt="Motorcycle Night Road"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-[0.55] contrast-[1.2]"
          />

          {/* Environmental Mist Overlay if Fog */}
          {environment === 'fog' && (
            <div className="absolute inset-0 bg-slate-200/20 backdrop-blur-[2px] mix-blend-overlay pointer-events-none transition-opacity duration-700" />
          )}

          {/* Dynamic Light Beam Simulation Overlays */}
          {setup === 'stock' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Weak yellow cone */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[220px] bg-amber-500/25 rounded-t-full blur-[60px]" />
              <div className="absolute inset-0 bg-black/55" />
            </motion.div>
          )}

          {setup === 'cheap-led' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Blinding unfocused white wash */}
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-slate-100/30 rounded-full blur-[80px]" />
              {environment === 'fog' && (
                <div className="absolute inset-0 bg-white/40 mix-blend-screen" />
              )}
            </motion.div>
          )}

          {setup === 'luminxpro' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* High intensity laser pencil spot + wide horizontal amber fog cutoff */}
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[300px] bg-cyan-300/35 rounded-full blur-[70px]" />
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[850px] h-[200px] bg-amber-400/25 rounded-full blur-[60px]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-48 h-48 bg-white/45 rounded-full blur-[35px]" />
            </motion.div>
          )}

          {/* Interactive Stat HUD Box */}
          <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-md p-4 rounded-2xl bg-[#090b11]/90 border border-slate-700/80 backdrop-blur-xl shadow-2xl z-20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold uppercase text-white flex items-center gap-1.5">
                {setup === 'luminxpro' ? (
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                )}
                {setup === 'stock' && 'Stock 35W Halogen Bulb'}
                {setup === 'cheap-led' && 'Generic Drop-In LED'}
                {setup === 'luminxpro' && 'LuminxPro X-Series Dual-Beam'}
              </span>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                setup === 'luminxpro' ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/40' : 'bg-red-950 text-red-400 border border-red-500/40'
              }`}>
                {setup === 'luminxpro' ? 'OPTIMAL SAFETY' : 'LIMITED VISION'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono border-t border-slate-800 pt-2 text-slate-300">
              <div>
                <span className="text-slate-500 text-[10px] block">OUTPUT</span>
                <span className="font-bold text-white">
                  {setup === 'stock' && '1,200 LM'}
                  {setup === 'cheap-led' && '3,800 LM'}
                  {setup === 'luminxpro' && '12,000 LM'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">SPOT REACH</span>
                <span className="font-bold text-white">
                  {setup === 'stock' && '45 Meters'}
                  {setup === 'cheap-led' && '110 Meters'}
                  {setup === 'luminxpro' && '450 Meters'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">CUTOFF LINE</span>
                <span className={`font-bold ${setup === 'luminxpro' ? 'text-cyan-400' : 'text-slate-400'}`}>
                  {setup === 'stock' && 'Dull Step'}
                  {setup === 'cheap-led' && 'Severe Glare'}
                  {setup === 'luminxpro' && 'Laser Sharp'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA prompt below simulator */}
        <div className="mt-8 text-center">
          <button
            onClick={onShopLights}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white font-mono font-bold text-xs tracking-wider transition-all shadow-lg hover:shadow-cyan-950/50"
          >
            <span>DISCOVER ALL LUMINXPRO BEAM PATTERNS IN SHOP</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </button>
        </div>
      </div>
    </section>
  );
};
