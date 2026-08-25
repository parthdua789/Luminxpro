export type Category = 
  | 'Auxiliary Lights'
  | 'LED Headlights'
  | 'Fog Lights'
  | 'Light Bars'
  | 'Indicators'
  | 'Mounting Accessories'
  | 'Electrical Accessories';

export type CollectionSlug = 
  | 'all'
  | 'night-rider'
  | 'touring'
  | 'adventure'
  | 'urban'
  | 'performance';

export interface ProductSpec {
  power: string;
  voltage: string;
  wattage: string;
  lumenOutput: string;
  beamType: string;
  colorTemperature: string;
  housingMaterial: string;
  waterproofRating: string;
  lensType: string;
  dimensions: string;
  lifespan: string;
  warranty: string;
  compatibility: string;
  operatingTemp: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified?: boolean;
  verifiedPurchase?: boolean;
  bikeModel?: string;
  helpfulCount: number;
}

export type ProductReview = Review;

export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  tagline: string;
  description: string;
  detailedStory: string;
  price: number;
  mrp: number;
  discount: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: Category;
  collections: CollectionSlug[];
  badge?: 'FLAGSHIP' | 'BEST SELLER' | 'NEW ARRIVAL' | 'PRO CHOICE' | 'LIMITED EDITION' | string;
  features: string[];
  specs: ProductSpec;
  compatibleBikes: string[]; // e.g. ["KTM Duke 390", "Royal Enfield Himalayan", "BMW R 1250 GS", "Universal 22mm-28mm"]
  inStock: boolean;
  stockCount: number;
  sku: string;
  beamType?: string;
  compatibilityNotes?: string;
  inTheBox?: string[];
  beamModes?: string[];
  boxContents?: string[];
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedBracketSize?: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface MotorcycleModel {
  brand: string;
  model: string;
  years: string;
  year?: string;
  bracketSize: string; // e.g. "22mm Crash Bar", "25mm Crash Bar", "7-inch Bucket", "Fork Clamp"
  recommendedProducts: string[]; // product IDs
  statorCapacity?: string;
  electricalReserve?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  items: OrderItem[];
  total: number;
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  trackingNumber: string;
  estimatedDelivery: string;
}

export interface FilterState {
  category: Category | 'All';
  collection: CollectionSlug;
  minPrice: number;
  maxPrice: number;
  selectedBikeBrand?: string;
  selectedBeamType?: string;
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating' | 'best-selling';
  searchQuery: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'lumi';
  text: string;
  timestamp: string;
  suggestedProducts?: string[]; // IDs of products
}
