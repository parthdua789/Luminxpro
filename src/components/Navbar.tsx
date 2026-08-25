import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Menu, 
  X, 
  Bike, 
  Sparkles, 
  ChevronRight,
  ShieldCheck,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const { 
    cartCount, 
    wishlist, 
    activeBike, 
    setIsCartOpen, 
    setIsSearchOpen, 
    setIsLumiOpen, 
    setIsBikeModalOpen 
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Shop', path: '/shop' },
    { label: 'Collections', path: '/collections' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#07080c]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/40'
            : 'bg-[#07080c]/70 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        {/* Clean Announcement Bar */}
        <div className="bg-slate-950/60 border-b border-white/[0.04] text-[11px] font-mono py-1.5 px-4 hidden sm:block">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span className="text-slate-300 font-medium">Free express shipping on all orders over ₹1,999</span>
            </div>
            <div className="flex items-center gap-5 text-slate-400">
              <span className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                2-Year Replacement Warranty
              </span>
              <span className="text-slate-700">|</span>
              <button 
                onClick={() => navigate('/account')}
                className="hover:text-cyan-400 transition-colors flex items-center gap-1"
              >
                <User className="w-3 h-3" />
                Account
              </button>
            </div>
          </div>
        </div>

        {/* Main Clean Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[68px]">
            
            {/* Left: Brand Logo */}
            <button
              onClick={() => handleNavClick('/')}
              className="flex items-center gap-3 group text-left focus:outline-none"
              id="navbar-brand-logo"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-200">
                <div className="w-3 h-3 rounded-full bg-[#07080c] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white font-display flex items-center">
                  LUMINX<span className="text-cyan-400">PRO</span>
                </span>
              </div>
            </button>

            {/* Center: Clean Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              <button
                onClick={() => handleNavClick('/')}
                className={`relative px-3.5 py-1.5 text-xs font-semibold tracking-wider font-mono uppercase transition-colors rounded-md ${
                  currentPath === '/'
                    ? 'text-cyan-400'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Home
                {currentPath === '/' && (
                  <motion.div
                    layoutId="cleanNavIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-cyan-400 rounded-full"
                  />
                )}
              </button>

              {navLinks.map(link => {
                const isActive = currentPath === link.path;
                return (
                  <button
                    key={link.path}
                    onClick={() => handleNavClick(link.path)}
                    className={`relative px-3.5 py-1.5 text-xs font-semibold tracking-wider font-mono uppercase transition-colors rounded-md ${
                      isActive
                        ? 'text-cyan-400'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="cleanNavIndicator"
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-cyan-400 rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right: Clean Action Utilities */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Bike Selector Pill */}
              <button
                onClick={() => setIsBikeModalOpen(true)}
                className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 ${
                  activeBike
                    ? 'border-cyan-500/40 bg-cyan-950/30 text-cyan-300 hover:bg-cyan-900/30'
                    : 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                title="Select your motorcycle for guaranteed fitment"
                id="navbar-bike-selector"
              >
                <Bike className={`w-3.5 h-3.5 ${activeBike ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span className="truncate max-w-[120px]">
                  {activeBike ? `${activeBike.brand} ${activeBike.model.split('/')[0]}` : 'Select Bike'}
                </span>
              </button>

              {/* AI Assistant Lumi Trigger */}
              <button
                onClick={() => setIsLumiOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium hover:border-cyan-400 hover:text-cyan-200 transition-all"
                title="Ask Lumi AI Lighting Expert"
                id="navbar-lumi-btn"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Ask Lumi</span>
              </button>

              <div className="h-4 w-[1px] bg-slate-800 mx-1 hidden sm:block" />

              {/* Search Icon */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors"
                aria-label="Search catalog"
                id="navbar-search-btn"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Wishlist Icon */}
              <button
                onClick={() => navigate('/wishlist')}
                className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors"
                aria-label="View Wishlist"
                id="navbar-wishlist-btn"
              >
                <Heart className={`w-4 h-4 ${wishlist.length > 0 ? 'text-cyan-400 fill-cyan-400/20' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400" />
                )}
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-all"
                aria-label="Open Cart"
                id="navbar-cart-btn"
              >
                <ShoppingBag className="w-4 h-4 text-cyan-400" />
                {cartCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-cyan-400 text-[10px] font-mono font-bold text-black leading-none">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors ml-0.5"
                aria-label="Toggle Navigation Menu"
                id="navbar-mobile-toggle"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-[#07080c]/98 backdrop-blur-2xl flex flex-col pt-24 px-6 pb-8 lg:hidden overflow-y-auto"
          >
            {/* Motorcycle Selector in Mobile Drawer */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Bike className="w-4 h-4 text-cyan-400" />
                  <span>SELECTED BIKE</span>
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsBikeModalOpen(true);
                  }}
                  className="text-xs font-mono text-cyan-400 font-bold hover:underline"
                >
                  {activeBike ? 'Change' : 'Select'}
                </button>
              </div>
              <p className="text-sm font-semibold text-white mt-1">
                {activeBike ? `${activeBike.brand} ${activeBike.model}` : 'Universal Fitment (No bike selected)'}
              </p>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex flex-col gap-1 flex-1">
              <button
                onClick={() => handleNavClick('/')}
                className={`flex items-center justify-between p-3.5 rounded-lg text-left text-base font-semibold font-mono tracking-wider transition-all ${
                  currentPath === '/'
                    ? 'bg-cyan-950/30 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <span>HOME</span>
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </button>

              {navLinks.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <button
                    key={link.path}
                    onClick={() => handleNavClick(link.path)}
                    className={`flex items-center justify-between p-3.5 rounded-lg text-left text-base font-semibold font-mono tracking-wider transition-all ${
                      isActive
                        ? 'bg-cyan-950/30 text-cyan-400 border border-cyan-500/30'
                        : 'text-slate-200 hover:bg-slate-900/40'
                    }`}
                  >
                    <span>{link.label.toUpperCase()}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-600'}`} />
                  </button>
                );
              })}

              <button
                onClick={() => handleNavClick('/account')}
                className="flex items-center justify-between p-3.5 rounded-lg text-left text-base font-semibold font-mono tracking-wider text-slate-200 hover:bg-slate-900/40"
              >
                <span>ACCOUNT & ORDERS</span>
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            {/* Mobile Bottom Lumi CTA */}
            <div className="pt-6 border-t border-slate-800/80 mt-auto flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsLumiOpen(true);
                }}
                className="w-full py-3 px-4 rounded-xl bg-cyan-950/50 border border-cyan-500/40 text-cyan-300 font-bold font-mono text-xs tracking-wider flex items-center justify-center gap-2 hover:bg-cyan-900/40 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                ASK LUMI AI LIGHTING EXPERT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
