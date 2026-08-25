import React from 'react';
import { 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Zap, 
  Instagram, 
  Youtube, 
  Twitter, 
  Facebook, 
  PhoneCall, 
  Mail, 
  MapPin 
} from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-[#050609] border-t border-slate-800 text-slate-400 text-xs font-sans">
      {/* 4 Trust Badges Strip */}
      <div className="border-b border-slate-800/80 py-10 bg-[#07090f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-display">2-YEAR WARRANTY</h4>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">No-questions replacement</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-display">EXPRESS SHIPPING</h4>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">Free on orders above ₹1,999</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-display">ROAD-LEGAL OPTICS</h4>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">DOT & E-Mark compliant</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-display">14-DAY RETURNS</h4>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">Guaranteed fitment guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 group text-left focus:outline-none"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <div className="w-3 h-3 rounded-full bg-[#07080c] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-wider text-white font-display">
                  LUMINX<span className="text-cyan-400">PRO</span>
                </span>
                <span className="text-[9px] font-mono tracking-[0.2em] text-slate-400 uppercase -mt-1">
                  Light Up Your Ride
                </span>
              </div>
            </button>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-sans">
              LuminxPro is an elite motorcycle lighting and accessories brand engineered for riders who demand unmatched optical throw, zero-glare cutoffs, and rugged aerospace durability.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Products */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-white font-bold tracking-wider uppercase font-display">CATALOG</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => navigate('/shop')} className="hover:text-cyan-400 transition-colors">
                  Auxiliary Light Pods
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shop')} className="hover:text-cyan-400 transition-colors">
                  LED Headlight Units
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shop')} className="hover:text-cyan-400 transition-colors">
                  Fog & Tail Lights
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shop')} className="hover:text-cyan-400 transition-colors">
                  Relay Wiring Harnesses
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/shop')} className="hover:text-cyan-400 transition-colors">
                  CNC Mounting Brackets
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Rider Support */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-white font-bold tracking-wider uppercase font-display">RIDER SUPPORT</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => navigate('/account')} className="hover:text-cyan-400 transition-colors">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors">
                  2-Year Warranty Claim
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors">
                  Installation Help & Wiring
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors">
                  Returns & Exchanges
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors">
                  Fitment Guarantee
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & HQ */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-white font-bold tracking-wider uppercase font-display">HEADQUARTERS</h4>
            <div className="space-y-2.5 text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Apex Optical Labs, Sector 14, Bengaluru, KA 560001</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>+91 800-LUMINX (Mon - Sat)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>riders@luminxpro.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-16 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} LUMINXPRO TECH PVT LTD. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/about')} className="hover:text-slate-300">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => navigate('/about')} className="hover:text-slate-300">
              Terms of Service
            </button>
            <span>•</span>
            <button onClick={() => navigate('/about')} className="hover:text-slate-300">
              Compliance & Certifications
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
