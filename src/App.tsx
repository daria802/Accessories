import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewArrivals } from './components/NewArrivals';
import { PromoBanner } from './components/PromoBanner';
import { AboutBrand } from './components/AboutBrand';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailPage } from './components/ProductDetailPage';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
  };

  const handleCloseProductDetail = () => {
    setSelectedProductId(null);
  };

  const scrollToNewArrivals = () => {
    const element = document.getElementById('new-arrivals');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {selectedProductId ? (
        <ProductDetailPage productId={selectedProductId} onClose={handleCloseProductDetail} />
      ) : (
        <>
          <Header wishlistCount={3} onCartClick={() => setIsCartOpen(true)} />
          <Hero onExploreClick={scrollToNewArrivals} />
          <div id="new-arrivals">
            <NewArrivals onProductClick={handleProductClick} />
          </div>
          <PromoBanner />
          <AboutBrand />
          <Footer />
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
      )}
    </div>
  );
}
