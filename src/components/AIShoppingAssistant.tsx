import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  Bike, 
  ShoppingBag, 
  Zap, 
  Loader2, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'user' | 'lumi';
  text: string;
  recommendedProductIds?: string[];
  timestamp: string;
}

export const AIShoppingAssistant: React.FC = () => {
  const { isLumiOpen, setIsLumiOpen, activeBike, addToCart } = useShop();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'lumi',
      text: `Hey rider! ⚡ I'm **Lumi**, your LuminxPro optical lighting & fitment specialist. Whether you want to pierce heavy mountain fog on a Himalayan, add high-speed spot reach to a Duke, or calculate stator electrical load, I'm here to build your dream setup.\n\nWhat motorcycle do you ride, or what conditions are you gearing up for?`,
      recommendedProductIds: ['x-series-aux', 'smartpro-harness'],
      timestamp: 'Just now',
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    activeBike ? `Best lighting setup for my ${activeBike.model}?` : 'Best setup for Himalayan 450?',
    'Difference between 6000K Spot vs 3000K Amber Fog?',
    'Will auxiliary lights drain my bike battery?',
    'Do I need a relay wiring harness?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isLumiOpen) {
      scrollToBottom();
    }
  }, [messages, isLumiOpen]);

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setIsLoading(true);

    try {
      // Build conversation history for API
      const history = messages.slice(-6).map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          activeBike: activeBike ? `${activeBike.brand} ${activeBike.model}` : null,
          history,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to get response from Lumi API');
      }

      const data = await res.json();
      
      const botMessage: Message = {
        id: `lumi-${Date.now()}`,
        sender: 'lumi',
        text: data.reply || "I've checked our technical database! Here are the optimal beam specs and direct fitments for your motorcycle.",
        recommendedProductIds: data.recommendedProductIds || ['x-series-aux'],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.warn('Lumi server error, generating local expert response:', err);
      // Fallback expert response
      let fallbackText = `Here is our engineering recommendation:\n\nFor high-performance night riding, we recommend pairing the **LuminxPro X-Series Dual-Beam Pods (12,000 LM)** with our **SmartPro Relay Wiring Harness**. This gives you 450M hyper-spot throw for fast highways, and zero-glare 3000K selective amber fog lights for monsoon and winter mists without overloading your bike's electrical system.`;
      let recs = ['x-series-aux', 'smartpro-harness'];

      if (textToSend.toLowerCase().includes('fog') || textToSend.toLowerCase().includes('rain')) {
        fallbackText = `For dense fog and rain, the **Vortex High-Penetration Fog Pods (3000K Amber)** are optimal. Standard white light bounces back into rider's eyes, while 3000K long wavelengths slice cleanly through water particles with zero bounce glare.`;
        recs = ['vortex-fog', 'smartpro-harness'];
      } else if (textToSend.toLowerCase().includes('headlight') || textToSend.toLowerCase().includes('round') || textToSend.toLowerCase().includes('interceptor') || textToSend.toLowerCase().includes('classic')) {
        fallbackText = `For 7-inch bucket motorcycles like the Interceptor 650 or Classic 350, the **AeroMatrix 7-Inch Multi-Projector LED Headlight** is a 100% direct plug-and-play H4 replacement. It draws only 50W while producing 6,500 LM with an active laser cutoff.`;
        recs = ['aeromatrix-7inch'];
      }

      const botFallback: Message = {
        id: `lumi-${Date.now()}`,
        sender: 'lumi',
        text: fallbackText,
        recommendedProductIds: recs,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, botFallback]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLumiOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-2 sm:p-6 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        exit={{ opacity: 0, scale: 0.95, x: 20 }}
        className="w-full max-w-lg h-[92vh] max-h-[750px] rounded-3xl bg-[#0b0e16] border border-cyan-500/40 shadow-2xl shadow-cyan-950/60 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#07090f] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black shadow-lg shadow-cyan-500/30">
              <Sparkles className="w-5 h-5" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#07090f]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-extrabold font-display text-white">LUMI AI</h3>
                <span className="px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-400 font-mono text-[9px] font-bold">
                  OPTICAL SPECIALIST
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                {activeBike ? `Active Bike: ${activeBike.brand} ${activeBike.model}` : 'Ask anything about lighting, fitment & wiring'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsLumiOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs">
          {messages.map(msg => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2`}>
                  <div
                    className={`p-4 rounded-2xl ${
                      isUser
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-medium shadow-md'
                        : 'bg-slate-900/90 border border-slate-800 text-slate-200 leading-relaxed shadow-lg'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.text}</div>
                    <div className={`text-[9px] font-mono mt-2 text-right ${isUser ? 'text-black/60' : 'text-slate-500'}`}>
                      {msg.timestamp}
                    </div>
                  </div>

                  {/* Embedded Product Recommendations */}
                  {!isUser && msg.recommendedProductIds && msg.recommendedProductIds.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {msg.recommendedProductIds.map(prodId => {
                        const prod = PRODUCTS.find(p => p.id === prodId);
                        if (!prod) return null;
                        return (
                          <div
                            key={prod.id}
                            className="p-3 rounded-xl bg-black/80 border border-cyan-500/30 flex items-center justify-between gap-3 hover:border-cyan-400 transition-all"
                          >
                            <img
                              src={prod.images[0]}
                              alt={prod.name}
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 rounded-lg object-contain bg-slate-950 p-1 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-bold text-white font-display text-xs truncate">
                                {prod.name}
                              </h5>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="font-mono font-bold text-cyan-400 text-xs">
                                  ₹{prod.price.toLocaleString('en-IN')}
                                </span>
                                <span className="font-mono text-[10px] text-slate-500 line-through">
                                  ₹{prod.mrp.toLocaleString('en-IN')}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => addToCart(prod, 1)}
                              className="px-3 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-mono font-bold text-[10px] tracking-wider shrink-0 flex items-center gap-1 shadow-md shadow-cyan-500/20"
                            >
                              <ShoppingBag className="w-3 h-3" />
                              <span>BUY</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-7 h-7 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 items-center text-slate-400 text-xs font-mono">
              <div className="w-7 h-7 rounded-xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <span>Lumi is calculating beam optics & motorcycle fitment...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-3 bg-[#080a0f] border-t border-slate-800 overflow-x-auto scrollbar-none flex gap-2">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-300 font-mono text-[10px] whitespace-nowrap transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-[#07090f] border-t border-slate-800">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={e => setInputQuery(e.target.value)}
              placeholder="Ask Lumi anything about your motorcycle setup..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs font-sans focus:border-cyan-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isLoading}
              className="p-3 rounded-xl bg-cyan-400 text-black hover:bg-cyan-300 disabled:opacity-40 disabled:hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
