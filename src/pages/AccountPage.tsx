import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Package, 
  Bike, 
  User, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Truck, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { MOTORCYCLE_DATABASE } from '../data/bikes';

interface AccountPageProps {
  navigate: (path: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ navigate, onSelectProduct }) => {
  const { orders, garageBikes, activeBike, setActiveBike, removeFromGarage, setIsBikeModalOpen } = useShop();
  const [activeTab, setActiveTab] = useState<'orders' | 'garage' | 'profile'>('orders');

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header Bar */}
        <div className="bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-8 mb-10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-2xl font-black font-display shadow-lg shadow-cyan-500/20">
              PD
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-white">Parth Dua</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-400 font-mono text-[10px] font-bold">
                  VIP RIDER
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400 mt-0.5">parth.dua@example.com • Bengaluru, KA</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center gap-6 border-t sm:border-t-0 sm:border-l border-slate-800 pt-4 sm:pt-0 sm:pl-6 w-full sm:w-auto justify-around sm:justify-start">
            <div className="text-center sm:text-left">
              <div className="text-xs font-mono text-slate-400">Total Orders</div>
              <div className="text-xl font-bold font-mono text-white">{orders.length}</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-xs font-mono text-slate-400">Garage Bikes</div>
              <div className="text-xl font-bold font-mono text-cyan-400">{garageBikes.length}</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-xs font-mono text-slate-400">Warranty Status</div>
              <div className="text-xs font-bold font-mono text-emerald-400 flex items-center gap-1 mt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Active (2-Yr)
              </div>
            </div>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-8">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-500/25'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>MY ORDERS ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('garage')}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'garage'
                ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-500/25'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Bike className="w-4 h-4" />
            <span>MY GARAGE ({garageBikes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'profile'
                ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-500/25'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>RIDER PROFILE</span>
          </button>
        </div>

        {/* Tab 1: Orders History */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="text-center py-16 bg-[#0c0f17] border border-slate-800 rounded-3xl p-8">
                <Package className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <h3 className="text-base font-bold font-display text-white">No orders placed yet</h3>
                <p className="text-xs text-slate-400 mt-1 font-sans">
                  Once you order your LuminxPro lighting system, you can track real-time courier updates here.
                </p>
                <button
                  onClick={() => navigate('/shop')}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs"
                >
                  Explore Catalog
                </button>
              </div>
            ) : (
              orders.map(order => (
                <div
                  key={order.id}
                  className="rounded-3xl bg-[#0c0f17] border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6"
                >
                  {/* Order Top Strip */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold font-mono text-sm">{order.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold uppercase">
                          {order.status}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-slate-400 mt-0.5">
                        Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="text-xs font-mono text-slate-400">Tracking Code:</div>
                      <div className="text-xs font-mono font-bold text-cyan-400">{order.trackingNumber}</div>
                    </div>
                  </div>

                  {/* Delivery Timeline Indicator */}
                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-3">
                      <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                        <Truck className="w-4 h-4" />
                        Express Air Courier In Transit
                      </span>
                      <span className="text-slate-400">Estimated Arrival: 2 Business Days</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-mono">
                      <div className="space-y-1 text-cyan-400">
                        <div className="h-1.5 rounded-full bg-cyan-400" />
                        <span>Confirmed</span>
                      </div>
                      <div className="space-y-1 text-cyan-400">
                        <div className="h-1.5 rounded-full bg-cyan-400" />
                        <span>Dispatched</span>
                      </div>
                      <div className="space-y-1 text-cyan-400">
                        <div className="h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        <span>In Transit</span>
                      </div>
                      <div className="space-y-1 text-slate-600">
                        <div className="h-1.5 rounded-full bg-slate-800" />
                        <span>Delivered</span>
                      </div>
                    </div>
                  </div>

                  {/* Ordered Items */}
                  <div className="space-y-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-xl bg-black object-contain p-1 shrink-0 border border-slate-800"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-white font-display">{item.name}</h4>
                            <div className="text-[11px] font-mono text-slate-400">Qty: {item.quantity} • ₹{item.price.toLocaleString('en-IN')} each</div>
                          </div>
                        </div>

                        <div className="text-xs font-mono font-bold text-white">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Total & Action Footer */}
                  <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
                    <div className="text-slate-400">
                      Paid via <strong className="text-white">{order.paymentMethod}</strong> • Total:{' '}
                      <strong className="text-cyan-400 text-sm">₹{order.total.toLocaleString('en-IN')}</strong>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => navigate('/contact')}
                        className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs font-mono"
                      >
                        Need Help / Warranty?
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Saved Garage Bikes */}
        {activeTab === 'garage' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold font-display text-white uppercase">SAVED MOTORCYCLES</h3>
                <p className="text-xs text-slate-400 font-sans">
                  Switch active motorcycle to filter fitment across the entire shop.
                </p>
              </div>

              <button
                onClick={() => setIsBikeModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider flex items-center gap-2 hover:bg-cyan-300 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>ADD MOTORCYCLE</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {garageBikes.map(bike => {
                const isActive = activeBike?.model === bike.model;
                return (
                  <div
                    key={bike.model}
                    className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                      isActive
                        ? 'bg-cyan-950/40 border-cyan-400 shadow-lg shadow-cyan-500/20'
                        : 'bg-[#0c0f17] border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-cyan-400 font-bold uppercase">{bike.brand}</span>
                        {isActive && (
                          <span className="px-2.5 py-0.5 rounded-full bg-cyan-400 text-black font-mono text-[10px] font-black uppercase">
                            ACTIVE FITMENT BIKE
                          </span>
                        )}
                      </div>
                      <h4 className="text-lg font-black font-display text-white">{bike.model}</h4>
                      <div className="text-xs font-mono text-slate-400 mt-1">Year: {bike.year} • Bracket: {bike.bracketSize}</div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                      {!isActive ? (
                        <button
                          onClick={() => setActiveBike(bike)}
                          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-cyan-300 text-xs font-mono font-bold transition-colors"
                        >
                          Set as Active Fitment
                        </button>
                      ) : (
                        <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          Currently Active in Store
                        </span>
                      )}

                      <button
                        onClick={() => removeFromGarage(bike.model)}
                        className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                        title="Remove from garage"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Rider Profile */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold font-display text-white uppercase border-b border-slate-800 pb-3">
              RIDER ACCOUNT SETTINGS
            </h3>

            <div className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue="Parth Dua"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Email Address</label>
                <input
                  type="email"
                  defaultValue="parth.dua@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Default Delivery Address</label>
                <textarea
                  rows={3}
                  defaultValue="42 Apex Trackway, Sector 14, Bengaluru, Karnataka - 560001"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-cyan-500 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  className="px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-bold font-mono text-xs hover:bg-cyan-300 transition-colors"
                >
                  Save Profile Updates
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
