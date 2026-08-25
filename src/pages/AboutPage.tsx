import React from 'react';
import { ShieldCheck, Eye, Zap, Flame, Compass, Award, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  navigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>The LuminxPro Engineering Creed</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display text-white tracking-tight uppercase">
            BORN FROM <span className="text-cyan-400">THE NIGHT</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base mt-3 font-sans max-w-xl mx-auto leading-relaxed">
            We build the lights we wanted on our own bikes when the road ended and the mountain fog moved in.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-12 mb-16 shadow-2xl">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white uppercase tracking-tight">
              STOP BLINDING OTHERS. <br />
              <span className="text-cyan-400">START SEEING THE ROAD.</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Every rider knows the feeling: you’re 800 kilometers into a ride, midnight strikes on an unlit mountain highway, and your stock factory headlight illuminates barely 30 meters ahead. You buy cheap aftermarket auxiliary lights, only to find they scatter light into the sky, blind oncoming truck drivers, and short-circuit the first time you ride through a monsoon.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              LuminxPro was founded in 2024 to end that compromise. We brought automotive-grade Total Internal Reflection (TIR) optics, aerospace 6063 billet CNC machining, and road-legal anti-glare cutoffs to modern performance motorcycles.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono text-cyan-400 font-bold">
              <span>• Zero Glare Cutoffs</span>
              <span>• 12,000 Raw Lumens</span>
              <span>• IP68 Submersible</span>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-4/3 rounded-2xl overflow-hidden border border-slate-800 bg-black">
            <img
              src="/src/assets/images/hero_superbike_night_1787636358906.jpg"
              alt="LuminxPro Night Testing"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.1]"
            />
          </div>
        </div>

        {/* 4 Laboratory Testing Standards */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              Apex Optical Testing Lab
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-display text-white mt-1 uppercase">
              HOW WE TEST EVERY UNIT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'TIR OPTICAL COLLIMATION',
                desc: 'Precision hard-coated polycarbonate lenses tested for 98% photon transmission without chromatic distortion.',
                icon: Eye,
              },
              {
                title: '15G VIBRATION DAMPING',
                desc: 'Tested on harmonic shaker tables simulating 50,000 kilometers of washboard gravel and potholed roads.',
                icon: Flame,
              },
              {
                title: 'SUBMERSION WATERPROOF',
                desc: 'IP68 certified under 1.5 meters of pressurized water with breathable Gore membrane equalization.',
                icon: ShieldCheck,
              },
              {
                title: 'THERMAL FLUID DYNAMICS',
                desc: 'Active 6063 heat sink micro-fins keeping internal LED junctions under 65°C even in 45°C summer desert heat.',
                icon: Award,
              },
            ].map((std, idx) => {
              const Icon = std.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-[#0c0f17] border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold font-display text-white">{std.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 font-sans leading-relaxed">{std.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 p-10 rounded-3xl border border-cyan-500/30">
          <h3 className="text-2xl sm:text-3xl font-black font-display text-white uppercase">
            READY TO UPGRADE YOUR NIGHT RIDING?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md mx-auto">
            Find the perfect lighting setup for your motorcycle model today.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-6 px-8 py-3.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/25 inline-flex items-center gap-2"
          >
            <span>SHOP LUMINXPRO HARDWARE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
