import React from 'react';
import { Zap, ShieldCheck, Wrench, Eye, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductBenefits: React.FC = () => {
  const benefits = [
    {
      id: 1,
      title: 'HIGH INTENSITY',
      subtitle: '12,000 Lumens / 450M Throw',
      description: 'Raw, piercing optical power engineered to turn dark mountain highways and forest trails into crystalline daylight.',
      metric: '12,000 LM',
      metricLabel: 'Lumen Output',
      icon: Zap,
      gradient: 'from-cyan-400 to-blue-500',
    },
    {
      id: 2,
      title: 'BUILT TO LAST',
      subtitle: 'Aerospace Billet CNC Aluminum',
      description: 'IP68 fully submersible waterproof rating, 15G anti-vibration damping, and active thermal cooling fins designed for brutal terrain.',
      metric: 'IP68',
      metricLabel: 'Submersible Rating',
      icon: ShieldCheck,
      gradient: 'from-sky-400 to-teal-400',
    },
    {
      id: 3,
      title: 'EASY INSTALLATION',
      subtitle: 'Plug-and-Play Precision Harness',
      description: 'Direct OEM-grade waterproof connectors, isolated 40A battery relay, and CNC handlebar switches with backlit status LEDs.',
      metric: '15 MIN',
      metricLabel: 'Typical Install',
      icon: Wrench,
      gradient: 'from-amber-400 to-orange-500',
    },
    {
      id: 4,
      title: 'RIDE WITH CONFIDENCE',
      subtitle: 'Road-Legal Anti-Glare Cutoff',
      description: 'Asymmetrical optical cutoff line that maximizes down-road visibility while never blinding oncoming drivers or pedestrians.',
      metric: 'DOT / E-MARK',
      metricLabel: 'Compliant Optics',
      icon: Eye,
      gradient: 'from-emerald-400 to-cyan-400',
    },
  ];

  return (
    <section className="relative bg-[#07080c] py-24 sm:py-32 border-t border-slate-900 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-cyan-950/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
            The LuminxPro Standard
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display text-white tracking-tight mt-3 uppercase">
            WHY RIDERS CHOOSE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
              LUMINXPRO
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-sans max-w-xl mx-auto">
            Every millimeter is purposefully designed to give riders superior visibility, bulletproof reliability, and distinctive road presence.
          </p>
        </div>

        {/* 4 Feature Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-8 rounded-3xl bg-[#0c0f17] border border-slate-800/90 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-cyan-950/40"
              >
                <div>
                  {/* Icon & Metric */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-500/40 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 tracking-widest font-bold">
                      0{benefit.id}
                    </span>
                  </div>

                  <h3 className="text-xl font-black font-display text-white tracking-tight">
                    {benefit.title}
                  </h3>
                  <h4 className="text-xs font-mono text-cyan-400 font-semibold mt-1">
                    {benefit.subtitle}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed mt-3 font-sans">
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom Metric Callout */}
                <div className="mt-8 pt-6 border-t border-slate-800/80">
                  <div className="text-2xl font-black font-mono text-white group-hover:text-cyan-300 transition-colors">
                    {benefit.metric}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5">
                    {benefit.metricLabel}
                  </div>
                </div>

                {/* Hover Glow Edge */}
                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
