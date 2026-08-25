import React, { useState, useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { CompatibilitySelector } from './components/CompatibilitySelector';
import { AIShoppingAssistant } from './components/AIShoppingAssistant';
import { ToastContainer } from './components/Toast';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';

function AppContent() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [selectedProductId, setSelectedProductId] = useState<string>('x-series-aux');

  // Handle URL hash changes or browser history
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '') || '/';
      if (hash.startsWith('/product/')) {
        const id = hash.replace('/product/', '');
        setSelectedProductId(id);
        setCurrentPath('/product');
      } else {
        setCurrentPath(hash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigate = (path: string) => {
    if (path.startsWith('/product/')) {
      const id = path.replace('/product/', '');
      setSelectedProductId(id);
      setCurrentPath('/product');
      window.location.hash = path;
    } else {
      setCurrentPath(path);
      window.location.hash = path;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    navigate(`/product/${productId}`);
  };

  return (
    <div className="min-h-screen bg-[#07080c] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* 1. Global Navigation Bar */}
      <Navbar currentPath={currentPath} navigate={navigate} />

      {/* 2. Page View Router */}
      <main className="flex-grow">
        {currentPath === '/' && (
          <HomePage navigate={navigate} onSelectProduct={handleSelectProduct} />
        )}
        {currentPath === '/shop' && (
          <ShopPage onSelectProduct={handleSelectProduct} />
        )}
        {currentPath === '/product' && (
          <ProductDetailPage
            productId={selectedProductId}
            navigate={navigate}
            onSelectProduct={handleSelectProduct}
          />
        )}
        {currentPath === '/collections' && (
          <CollectionsPage onSelectProduct={handleSelectProduct} navigate={navigate} />
        )}
        {currentPath === '/about' && (
          <AboutPage navigate={navigate} />
        )}
        {currentPath === '/contact' && (
          <ContactPage />
        )}
        {currentPath === '/wishlist' && (
          <WishlistPage navigate={navigate} onSelectProduct={handleSelectProduct} />
        )}
        {currentPath === '/checkout' && (
          <CheckoutPage navigate={navigate} onSelectProduct={handleSelectProduct} />
        )}
        {currentPath === '/account' && (
          <AccountPage navigate={navigate} onSelectProduct={handleSelectProduct} />
        )}
      </main>

      {/* 3. Global Footer */}
      <Footer navigate={navigate} />

      {/* 4. Global Modals & Drawers */}
      <CartDrawer navigate={navigate} onSelectProduct={handleSelectProduct} />
      <SearchOverlay navigate={navigate} onSelectProduct={handleSelectProduct} />
      <CompatibilitySelector />
      <AIShoppingAssistant onSelectProduct={handleSelectProduct} />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
