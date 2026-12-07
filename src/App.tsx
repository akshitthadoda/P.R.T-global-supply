import React, { useState, useEffect } from 'react';
import { ViewTab, Product, FilterState, Category } from './types';
import { PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { InfoPages } from './components/InfoPages';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const PAGE_TITLES: Record<ViewTab, string> = {
  home: 'PRT Globle | Industrial Raw Materials Sourcing & B2B Supply',
  products: 'Product Catalogue | PRT Globle',
  about: 'About Us | PRT Globle',
  sourcing: 'Direct Sourcing Process | PRT Globle',
  contact: 'Contact & Request a Quote | PRT Globle',
};

export function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quoteProduct, setQuoteProduct] = useState<string>('');

  const [filterState, setFilterState] = useState<FilterState>({
    category: 'All Products',
    applications: [],
    searchQuery: '',
    sortBy: 'Recommended',
    viewMode: 'grid',
  });

  // Update document title and scroll cleanly to top when switching views
  useEffect(() => {
    document.title = PAGE_TITLES[activeTab];
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Select category from Home or Footer and open Products catalog
  const handleSelectCategory = (cat: string) => {
    setFilterState((prev) => ({
      ...prev,
      category: cat as Category,
      searchQuery: '',
    }));
  };

  // Navigate to Contact enquiry form with an optional pre-selected product
  const handleNavigateToQuote = (productName?: string) => {
    setQuoteProduct(productName || '');
    setActiveTab('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#1F2937]">
      {/* Primary Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={filterState.searchQuery}
        setSearchQuery={(q) =>
          setFilterState((prev) => ({ ...prev, searchQuery: q }))
        }
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            setActiveTab={setActiveTab}
            setSelectedCategory={handleSelectCategory}
          />
        )}

        {activeTab === 'products' && (
          <CatalogView
            products={PRODUCTS}
            filterState={filterState}
            setFilterState={setFilterState}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onNavigateContact={handleNavigateToQuote}
            setActiveTab={setActiveTab}
          />
        )}

        {['about', 'sourcing', 'contact'].includes(activeTab) && (
          <InfoPages
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            preselectedProduct={quoteProduct}
          />
        )}
      </main>

      {/* Product Specification Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleNavigateToQuote}
      />

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onSelectCategory={handleSelectCategory}
      />

      {/* Mobile Sticky Action Bar */}
      <MobileBottomNav setActiveTab={setActiveTab} />

      {/* Persistent Floating Contact Widget */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
