import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  QrCode, 
  Banknote, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight, 
  Lock, 
  Bike,
  PackageCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { Order } from '../types';

interface CheckoutPageProps {
  navigate: (path: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ navigate, onSelectProduct }) => {
  const { cart, subtotal, discountAmount, appliedCoupon, shippingFee, total, placeOrder } = useShop();

  // Form State
  const [fullName, setFullName] = useState('Parth Dua');
  const [email, setEmail] = useState('parth.dua@example.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [street, setStreet] = useState('42 Apex Trackway, Sector 14');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('560001');

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('parth@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8891');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('•••');

  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !street || !pincode) return;

    setIsProcessing(true);
    setTimeout(() => {
      const order = placeOrder(
        {
          fullName,
          street,
          city,
          state,
          pincode,
          phone,
        },
        paymentMethod.toUpperCase()
      );
      setConfirmedOrder(order);
      setIsProcessing(false);
    }, 1200);
  };

  // If order is placed successfully, show Order Confirmation Receipt
  if (confirmedOrder) {
    return (
      <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="rounded-3xl bg-[#0c0f17] border border-cyan-500/40 p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden"
          >
            {/* Top Success Glow */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

            <div className="w-16 h-16 rounded-full bg-cyan-950/80 border border-cyan-400 flex items-center justify-center text-cyan-400 mx-auto mb-4 shadow-lg shadow-cyan-500/30">
              <PackageCheck className="w-8 h-8" />
            </div>

            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              ORDER CONFIRMED & DISPATCH PREPARED
            </span>
            <h1 className="text-3xl sm:text-4xl font-black font-display text-white mt-1 uppercase">
              THANK YOU FOR YOUR ORDER!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-sans mt-2">
              We’ve sent your tracking code and invoice to <strong className="text-white">{email}</strong>.
            </p>

            {/* Order Details Card */}
            <div className="mt-8 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-left space-y-4 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-2">
                <div>
                  <span className="text-slate-400 text-[10px] block uppercase">Order Reference</span>
                  <span className="text-white font-bold text-sm">{confirmedOrder.id}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block uppercase">Tracking ID (Express Air)</span>
                  <span className="text-cyan-400 font-bold">{confirmedOrder.trackingNumber}</span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3 pt-2">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3">
                    <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-12 h-12 rounded-lg bg-black p-1 object-contain shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-bold truncate">{item.name}</div>
                      <div className="text-slate-400 text-[11px]">Qty: {item.quantity} • ₹{item.price.toLocaleString('en-IN')} each</div>
                    </div>
                    <div className="text-white font-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                  </div>
                ))}
              </div>

              {/* Shipping Address & Total */}
              <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Delivery Address:</span>
                  <span className="text-slate-300 font-sans text-xs">{confirmedOrder.shippingAddress.fullName}, {confirmedOrder.shippingAddress.street}, {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state} - {confirmedOrder.shippingAddress.pincode}</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-slate-400 text-[10px] uppercase block">Total Amount Paid:</span>
                  <span className="text-cyan-400 font-extrabold text-lg">₹{confirmedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('/account')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/25"
              >
                VIEW IN MY ORDERS & TRACK
              </button>
              <button
                onClick={() => navigate('/shop')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs hover:border-slate-500 transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // If cart is empty
  if (cart.length === 0) {
    return (
      <div className="bg-[#07080c] min-h-screen text-slate-100 pt-32 pb-24 text-center">
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-[#0c0f17] border border-slate-800">
          <h2 className="text-xl font-bold font-display text-white">Your cart is empty</h2>
          <p className="text-xs text-slate-400 mt-2 font-sans">
            Add items to your cart before proceeding to checkout.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-6 px-6 py-3 rounded-xl bg-cyan-400 text-black font-mono font-bold text-xs"
          >
            Explore Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#07080c] min-h-screen text-slate-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-slate-800/80 pb-6 mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1">
              <Lock className="w-4 h-4 text-cyan-400" />
              <span>256-Bit Encrypted Secure Checkout</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display text-white tracking-tight uppercase">
              CHECKOUT & <span className="text-cyan-400">DISPATCH</span>
            </h1>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Checkout Steps */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Shipping Address */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0c0f17] border border-slate-800 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-cyan-400 text-black font-mono font-bold text-xs flex items-center justify-center">
                  1
                </span>
                <h2 className="text-lg font-black font-display text-white uppercase">
                  SHIPPING & RIDER DETAILS
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Rider Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Mobile Phone (For Courier Updates) *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Email Address (For Invoices & Tracking) *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Street Address / House No / Landmark *</label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={e => setStreet(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={e => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={e => setPincode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Payment Method */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0c0f17] border border-slate-800 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-cyan-400 text-black font-mono font-bold text-xs flex items-center justify-center">
                  2
                </span>
                <h2 className="text-lg font-black font-display text-white uppercase">
                  PAYMENT GATEWAY
                </h2>
              </div>

              {/* Payment Tabs */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: QrCode, sub: 'GPay, PhonePe, Paytm' },
                  { id: 'card', label: 'Card', icon: CreditCard, sub: 'Visa, Master, RuPay' },
                  { id: 'cod', label: 'COD', icon: Banknote, sub: 'Pay on Delivery' },
                ].map(item => {
                  const Icon = item.icon;
                  const isSel = paymentMethod === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPaymentMethod(item.id as any)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        isSel
                          ? 'bg-cyan-950/50 border-cyan-400 text-white shadow-lg'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-2 ${isSel ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <div className="font-bold text-xs font-mono text-white">{item.label}</div>
                      <div className="text-[10px] text-slate-400 truncate mt-0.5">{item.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* UPI fields */}
              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <label className="block text-xs font-mono text-slate-300">Enter UPI ID (VPA)</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={e => setUpiId(e.target.value)}
                    placeholder="e.g. yourname@okhdfcbank"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-slate-700 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                  />
                  <div className="text-[11px] font-mono text-slate-400">
                    Instant zero-fee transaction via secure NPCI gateway.
                  </div>
                </div>
              )}

              {/* Card fields */}
              {paymentMethod === 'card' && (
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={e => setCardNumber(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black border border-slate-700 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={e => setCardExpiry(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-slate-700 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">CVV</label>
                      <input
                        type="text"
                        value={cardCvv}
                        onChange={e => setCardCvv(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-slate-700 text-white text-xs font-mono focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-xs font-mono text-amber-300">
                  Cash on Delivery available. Please keep cash or UPI QR ready upon arrival of courier agent.
                </div>
              )}
            </div>
          </div>

          {/* Right Order Summary Column */}
          <div className="lg:col-span-5 bg-[#0c0f17] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl sticky top-28">
            <h3 className="text-base font-bold font-display text-white uppercase tracking-wider border-b border-slate-800 pb-3">
              ORDER SUMMARY ({cart.length} ITEMS)
            </h3>

            {/* Cart preview */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <img src={item.product.images[0]} alt={item.product.name} referrerPolicy="no-referrer" className="w-12 h-12 rounded-lg bg-black p-1 object-contain shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                    <div className="text-[11px] font-mono text-slate-400">Qty: {item.quantity}</div>
                  </div>
                  <div className="text-xs font-mono font-bold text-white">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>

            {/* Breakdown */}
            <div className="space-y-2 text-xs font-mono text-slate-300 pt-4 border-t border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount ({appliedCoupon})</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">Express Air Shipping</span>
                <span>{shippingFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `₹${shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-white pt-3 border-t border-slate-800">
                <span>Total Amount</span>
                <span className="text-xl text-cyan-400 font-mono font-black">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-black font-mono font-black text-sm tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
            >
              {isProcessing ? (
                <span>PROCESSING ORDER...</span>
              ) : (
                <>
                  <span>CONFIRM & PLACE ORDER • ₹{total.toLocaleString('en-IN')}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-[11px] font-mono text-slate-500 text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Includes 2-Year Direct Replacement Warranty</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
