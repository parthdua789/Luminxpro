import React, { useState } from 'react';
import { PhoneCall, Mail, MapPin, MessageSquare, ChevronDown, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'motion/react';

export const ContactPage: React.FC = () => {
  const { addToast } = useShop();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('fitment');
  const [bikeModel, setBikeModel] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Will installing LuminxPro lights void my new motorcycle manufacturer warranty?',
      a: 'No! When installed using our SmartPro Relay Harness, the lights draw power directly from the battery terminals and are isolated via an internal 40A relay and fuse. No OEM motorcycle wires are spliced or cut, preserving your factory electrical warranty 100%.',
    },
    {
      q: 'Are LuminxPro auxiliary lights and headlights road-legal?',
      a: 'Yes. LuminxPro lights feature precision optical cutoffs complying with DOT and E-Mark standards. When adjusted properly, the horizontal cutoff illuminates the asphalt without casting glare into oncoming drivers’ eye-lines.',
    },
    {
      q: 'How does the 2-Year No-Questions-Asked Replacement Warranty work?',
      a: 'If any LED emitter, driver, seal, or switch malfunctions within 24 months of purchase, simply submit a video via WhatsApp or email to riders@luminxpro.com. We will dispatch a brand-new replacement unit with free express courier.',
    },
    {
      q: 'Can my bike’s stator/alternator handle two 60W auxiliary lights?',
      a: 'Yes. Modern motorcycles from 150cc to 1300cc (such as KTM Duke, Himalayan 450, Dominar 400, Interceptor 650) have stator reserves between 180W and 450W. A pair of LuminxPro pods consumes 60W total, which is well within safe operating limits.',
    },
    {
      q: 'How long does standard and express shipping take?',
      a: 'Orders placed before 2:00 PM are dispatched the same business day via Express Air courier. Delivery takes 2-4 business days across all major Indian cities and state capitals.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    addToast('success', 'Message Dispatched', 'Our senior rider engineering team will reply within 2 business hours.');
  };

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-mono text-xs uppercase tracking-widest mb-3">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Rider Support Hotline</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display text-white tracking-tight uppercase">
            WE ARE HERE <span className="text-cyan-400">TO HELP</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base mt-3 font-sans max-w-xl mx-auto">
            Got questions about stator load, bracket clamps, or warranty claims? Talk to a fellow motorcycle specialist.
          </p>
        </div>

        {/* Contact Form & Contact Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Contact Cards Left */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-[#0c0f17] border border-slate-800 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase">Rider Hotline</div>
                  <div className="text-base font-bold text-white font-mono">+91 800-LUMINX (586469)</div>
                  <div className="text-[11px] text-slate-500 font-mono">Mon – Sat: 9:00 AM – 8:00 PM IST</div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase">Direct Email</div>
                  <div className="text-base font-bold text-white font-mono">riders@luminxpro.com</div>
                  <div className="text-[11px] text-slate-500 font-mono">Average reply in 2 hours</div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase">Optical Engineering Lab</div>
                  <div className="text-sm font-bold text-white font-display">Apex Optical Labs, Sector 14</div>
                  <div className="text-[11px] text-slate-500 font-mono">Bengaluru, Karnataka 560001</div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Banner */}
            <div className="p-6 rounded-3xl bg-emerald-950/30 border border-emerald-500/40">
              <h4 className="text-sm font-bold text-emerald-400 font-display uppercase flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>INSTANT WHATSAPP FITMENT DESK</span>
              </h4>
              <p className="text-xs text-slate-300 mt-2 font-sans leading-relaxed">
                Send a photo of your bike crash guard or headlight bucket to <strong>+91 98765 43210</strong> for instant confirmation of required bracket sizes.
              </p>
            </div>
          </div>

          {/* Form Right */}
          <div className="lg:col-span-7 bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black font-display text-white">MESSAGE RECEIVED</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-md mx-auto">
                  Thanks for reaching out, {name}. A member of our technical team has received your ticket and will follow up shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-black font-display text-white mb-6 uppercase">
                  SEND AN INQUIRY OR WARRANTY TICKET
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Rider Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. Aryan Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="rider@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+91 98765 XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Inquiry Type</label>
                    <select
                      value={inquiryType}
                      onChange={e => setInquiryType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                    >
                      <option value="fitment">Motorcycle Fitment Advice</option>
                      <option value="warranty">2-Year Warranty Claim</option>
                      <option value="installation">Wiring & Installation Support</option>
                      <option value="dealership">Dealership / Wholesale Orders</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Your Motorcycle Make & Model</label>
                  <input
                    type="text"
                    value={bikeModel}
                    onChange={e => setBikeModel(e.target.value)}
                    placeholder="e.g. Royal Enfield Himalayan 450 (2024)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Message / Question *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Describe what you need help with (bracket size, wiring question, or order details)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-sans focus:border-cyan-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/25"
                >
                  DISPATCH MESSAGE TO ENGINEERING TEAM
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white mt-1 uppercase">
              FREQUENTLY ASKED RIDER QUESTIONS
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#0c0f17] border border-slate-800 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm font-bold font-display text-white hover:text-cyan-300 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-5 pb-5 text-xs text-slate-400 font-sans leading-relaxed border-t border-slate-800/80 pt-3"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
