import { useState, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { FeaturedProducts } from './components/FeaturedProducts';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Dashboard } from './components/Dashboard';
import { motion, AnimatePresence } from 'motion/react';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const productGridRef = useRef<HTMLDivElement>(null);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleSignInSuccess = (email: string) => {
    setIsSignedIn(true);
    setUserEmail(email);
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
    setUserEmail('');
    setIsDashboardOpen(false);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleGoHome = () => {
    setSelectedCategory('all');
    setSelectedProduct(null);
    // Scroll to top of page smoothly
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    // Scroll to product grid with smooth animation
    setTimeout(() => {
      productGridRef.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }, 100);
  };

  const handleShopNowClick = () => {
    setSelectedCategory('all');
    // Scroll to product grid with smooth animation
    setTimeout(() => {
      productGridRef.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBanner />
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        onLogoClick={handleGoHome}
        isSignedIn={isSignedIn}
        userEmail={userEmail}
        onSignInSuccess={handleSignInSuccess}
        onSignOut={handleSignOut}
        onDashboardClick={() => setIsDashboardOpen(true)}
      />
      
      <AnimatePresence mode="wait">
        {selectedProduct ? (
          <motion.div
            key="product-detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ProductDetail
              product={selectedProduct}
              onBack={() => setSelectedProduct(null)}
              onAddToCart={addToCart}
            />
          </motion.div>
        ) : (
          <motion.div
            key="product-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Hero onShopNowClick={handleShopNowClick} />
            <FeaturedProducts onProductClick={setSelectedProduct} onAddToCart={addToCart} />
            <div ref={productGridRef}>
              <ProductGrid
                selectedCategory={selectedCategory}
                onProductClick={setSelectedProduct}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      <Dashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        userEmail={userEmail}
      />
    </div>
  );
}