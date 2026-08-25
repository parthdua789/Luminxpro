import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, MotorcycleModel } from '../types';
import { PRODUCTS } from '../data/products';
import { MOTORCYCLE_DATABASE } from '../data/bikes';

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
}

interface ShopContextType {
  cart: CartItem[];
  wishlist: Product[];
  recentlyViewed: Product[];
  orders: Order[];
  activeBike: MotorcycleModel | null;
  savedGarageBikes: MotorcycleModel[];
  
  // UI Drawers & Modals
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isLumiOpen: boolean;
  setIsLumiOpen: (open: boolean) => void;
  isBikeModalOpen: boolean;
  setIsBikeModalOpen: (open: boolean) => void;
  
  // Toasts
  toasts: ToastMessage[];
  addToast: (type: 'success' | 'info' | 'warning', title: string, message: string) => void;
  removeToast: (id: string) => void;

  // Cart operations
  addToCart: (product: Product, quantity?: number, selectedColor?: string, selectedBracketSize?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { success: boolean; message: string; discountPercent?: number };
  removeCoupon: () => void;
  shippingFee: number;
  freeShippingTarget: number;
  amountNeededForFreeShipping: number;
  total: number;

  // Wishlist operations
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCart: (productId: string) => void;
  
  // Bike / Garage fitment
  setActiveBike: (bike: MotorcycleModel | null) => void;
  saveBikeToGarage: (bike: MotorcycleModel) => void;
  removeBikeFromGarage: (brand: string, model: string) => void;
  checkFitment: (productId: string, bike?: MotorcycleModel | null) => { isCompatible: boolean; note: string };

  // Recently Viewed
  addToRecentlyViewed: (product: Product) => void;

  // Orders
  placeOrder: (shippingAddress: Order['shippingAddress'], paymentMethod: string) => Order;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const FREE_SHIPPING_TARGET = 1999;

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('luminxpro_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('luminxpro_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Recently viewed
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('luminxpro_recent');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active selected motorcycle
  const [activeBike, setActiveBikeState] = useState<MotorcycleModel | null>(() => {
    try {
      const saved = localStorage.getItem('luminxpro_active_bike');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Saved Garage
  const [savedGarageBikes, setSavedGarageBikes] = useState<MotorcycleModel[]>(() => {
    try {
      const saved = localStorage.getItem('luminxpro_garage');
      return saved ? JSON.parse(saved) : [MOTORCYCLE_DATABASE[0], MOTORCYCLE_DATABASE[4]];
    } catch {
      return [MOTORCYCLE_DATABASE[0]];
    }
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('luminxpro_orders');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    // Default initial mock order for realism
    return [
      {
        id: 'LP-ORD-89421',
        date: '2026-08-18',
        status: 'Delivered',
        items: [
          {
            productId: 'x-series-aux',
            name: 'LuminxPro X-Series Dual-Beam LED Auxiliary Light Pods (Pair)',
            price: 5999,
            quantity: 1,
            image: '/src/assets/images/x_series_aux_light_1787636372473.jpg',
          },
          {
            productId: 'smartpro-harness',
            name: 'SmartPro Waterproof Relay Wiring Harness & Handlebar Switch Kit',
            price: 1499,
            quantity: 1,
            image: '/src/assets/images/x_series_aux_light_1787636372473.jpg',
          }
        ],
        total: 7498,
        shippingAddress: {
          fullName: 'Parth Dua',
          street: '42 Apex Trackway, Sector 14',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560001',
          phone: '+91 98765 43210',
        },
        trackingNumber: 'DEL-LP-98741029',
        estimatedDelivery: 'Delivered on Aug 21, 2026',
      }
    ];
  });

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLumiOpen, setIsLumiOpen] = useState(false);
  const [isBikeModalOpen, setIsBikeModalOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscountRate, setCouponDiscountRate] = useState<number>(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('luminxpro_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('luminxpro_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('luminxpro_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('luminxpro_garage', JSON.stringify(savedGarageBikes));
  }, [savedGarageBikes]);

  useEffect(() => {
    localStorage.setItem('luminxpro_orders', JSON.stringify(orders));
  }, [orders]);

  const addToast = (type: 'success' | 'info' | 'warning', title: string, message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addToCart = (product: Product, quantity = 1, selectedColor?: string, selectedBracketSize?: string) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      } else {
        return [...prev, { product, quantity, selectedColor, selectedBracketSize }];
      }
    });

    addToast('success', 'Added to Cart', `${product.name} has been added.`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    const removedItem = cart.find(i => i.product.id === productId);
    setCart(prev => prev.filter(item => item.product.id !== productId));
    if (removedItem) {
      addToast('info', 'Item Removed', `${removedItem.product.name} was removed from your cart.`);
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        addToast('info', 'Removed from Wishlist', `${product.name} removed from your saved items.`);
        return prev.filter(p => p.id !== product.id);
      } else {
        addToast('success', 'Saved to Wishlist', `${product.name} added to your wishlist.`);
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(p => p.id === productId);
  };

  const moveToCart = (productId: string) => {
    const prod = wishlist.find(p => p.id === productId) || PRODUCTS.find(p => p.id === productId);
    if (prod) {
      addToCart(prod, 1);
      setWishlist(prev => prev.filter(p => p.id !== productId));
    }
  };

  const setActiveBike = (bike: MotorcycleModel | null) => {
    setActiveBikeState(bike);
    if (bike) {
      localStorage.setItem('luminxpro_active_bike', JSON.stringify(bike));
      addToast('info', 'Motorcycle Fitment Active', `Showing compatible gear for ${bike.brand} ${bike.model}.`);
    } else {
      localStorage.removeItem('luminxpro_active_bike');
    }
  };

  const saveBikeToGarage = (bike: MotorcycleModel) => {
    setSavedGarageBikes(prev => {
      if (prev.some(b => b.brand === bike.brand && b.model === bike.model)) {
        return prev;
      }
      return [...prev, bike];
    });
    setActiveBike(bike);
    addToast('success', 'Added to Garage', `${bike.brand} ${bike.model} is now your active motorcycle.`);
  };

  const removeBikeFromGarage = (brand: string, model: string) => {
    setSavedGarageBikes(prev => prev.filter(b => !(b.brand === brand && b.model === model)));
    if (activeBike?.brand === brand && activeBike?.model === model) {
      setActiveBike(null);
    }
  };

  const checkFitment = (productId: string, bikeToCheck = activeBike) => {
    if (!bikeToCheck) return { isCompatible: true, note: 'Universal compatibility with standard mounts.' };
    
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return { isCompatible: true, note: 'Universal fitment' };

    // Universal electrical or mounts
    if (prod.category === 'Electrical Accessories' || prod.category === 'Mounting Accessories') {
      return { isCompatible: true, note: `Direct fit for ${bikeToCheck.model} with ${bikeToCheck.bracketSize}` };
    }

    if (bikeToCheck.recommendedProducts.includes(productId)) {
      return { isCompatible: true, note: `Guaranteed 100% Direct Fit for ${bikeToCheck.brand} ${bikeToCheck.model}` };
    }

    // Check round headlight
    if (prod.category === 'LED Headlights') {
      if (bikeToCheck.bracketSize.includes('7-inch Bucket') || bikeToCheck.model.includes('Interceptor') || bikeToCheck.model.includes('Classic') || bikeToCheck.model.includes('Bonneville')) {
        return { isCompatible: true, note: `Direct H4 Replacement for ${bikeToCheck.model} 7-inch bucket.` };
      } else {
        return { isCompatible: false, note: `May require custom 7-inch mounting bracket for ${bikeToCheck.model}.` };
      }
    }

    return { isCompatible: true, note: `Mounts cleanly via ${bikeToCheck.bracketSize}` };
  };

  const addToRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'LUMINX10' || cleanCode === 'RIDENIGHT' || cleanCode === 'PRO10') {
      setAppliedCoupon(cleanCode);
      setCouponDiscountRate(0.10);
      addToast('success', 'Coupon Applied', '10% discount has been applied to your order!');
      return { success: true, message: '10% discount applied!', discountPercent: 10 };
    }
    if (cleanCode === 'EXPEDITION15' || cleanCode === 'LUMI15') {
      setAppliedCoupon(cleanCode);
      setCouponDiscountRate(0.15);
      addToast('success', 'VIP Discount Applied', '15% discount applied successfully!');
      return { success: true, message: '15% VIP discount applied!', discountPercent: 15 };
    }
    return { success: false, message: 'Invalid coupon code. Try LUMINX10 or RIDENIGHT.' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscountRate(0);
    addToast('info', 'Coupon Removed', 'Promo discount was removed.');
  };

  // Pricing calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * couponDiscountRate);
  const shippingFee = (subtotal >= FREE_SHIPPING_TARGET || subtotal === 0) ? 0 : 199;
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_TARGET - subtotal);
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const placeOrder = (shippingAddress: Order['shippingAddress'], paymentMethod: string): Order => {
    const newOrder: Order = {
      id: `LP-ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      items: cart.map(i => ({
        productId: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.images[0],
      })),
      total,
      shippingAddress,
      trackingNumber: `EXP-LP-${Math.floor(10000000 + Math.random() * 90000000)}`,
      estimatedDelivery: 'Estimated 2-4 business days via Express Air',
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setAppliedCoupon(null);
    setCouponDiscountRate(0);
    addToast('success', 'Order Confirmed!', `Order #${newOrder.id} has been placed successfully.`);
    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        recentlyViewed,
        orders,
        activeBike,
        savedGarageBikes,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isLumiOpen,
        setIsLumiOpen,
        isBikeModalOpen,
        setIsBikeModalOpen,
        toasts,
        addToast,
        removeToast,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        discountAmount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        shippingFee,
        freeShippingTarget: FREE_SHIPPING_TARGET,
        amountNeededForFreeShipping,
        total,
        toggleWishlist,
        isInWishlist,
        moveToCart,
        setActiveBike,
        saveBikeToGarage,
        removeBikeFromGarage,
        checkFitment,
        addToRecentlyViewed,
        placeOrder,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
