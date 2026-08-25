import React, { useState } from 'react';
import { Mail, Check, Copy, Sparkles, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Newsletter: React.FC = () => {
  const { addToast } = useShop();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [unlockedCode, setUnlockedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setUnlockedCode(data.couponCode || 'LUMINX10');
      addToast('success', 'VIP Pass Unlocked!', 'Welcome to the crew. 10% discount code is now active.');
    } catch {
      setUnlockedCode('LUMINX10');
      addToast('success', 'VIP Pass Unlocked!', 'Use code LUMINX10 for 10% off.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = () => {
    if (!unlockedCode) return;
    navigator.clipboard.writeText(unlockedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast('info', 'Code Copied', `Coupon ${unlockedCode} copied to clipboard!`);
  };

  return (
    <section className="relative bg-[#07080c] py-20 sm:py-28 border-t border-slate-900 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-950/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0c0f17] via-[#101522] to-[#0c0f17] border border-cyan-500/40 p-8 sm:p-12 lg:p-16 shadow-2xl text-center overflow-hidden">
          {/* Subtle top laser glow */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>LuminxPro VIP Access</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight uppercase">
            RIDE INTO <span className="text-cyan-400">WHAT'S NEXT</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto font-sans leading-relaxed">
            Join 18,000+ performance riders. Get early access to new optical projector drops, expedition route guides, and an instant 10% discount on your first order.
          </p>

          {!unlockedCode ? (
            <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your rider email address..."
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs font-mono focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-mono font-extrabold text-xs tracking-wider transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 shrink-0"
              >
                <span>UNLOCK 10% OFF</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="mt-8 max-w-md mx-auto p-4 rounded-2xl bg-cyan-950/40 border border-cyan-400 text-center animate-fade-in">
              <div className="text-xs font-mono text-cyan-300 font-bold uppercase mb-1">
                🎉 YOUR 10% VIP DISCOUNT CODE:
              </div>
              <div className="flex items-center justify-center gap-3 mt-2">
                <span className="text-2xl font-black font-mono text-white tracking-widest bg-black/60 px-4 py-2 rounded-xl border border-cyan-500/40">
                  {unlockedCode}
                </span>
                <button
                  onClick={handleCopy}
                  className="p-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-mono text-xs font-bold flex items-center gap-1 shadow-md shadow-cyan-500/20"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
              <p className="text-[11px] font-mono text-slate-400 mt-2">
                Applied automatically or enter at checkout for instant 10% off!
              </p>
            </div>
          )}

          <div className="mt-8 flex items-center justify-center gap-6 text-[11px] font-mono text-slate-500">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              Zero Spam, Ever
            </span>
            <span>•</span>
            <span>Unsubscribe Anytime</span>
            <span>•</span>
            <span>Rider Privacy Guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  );
};
