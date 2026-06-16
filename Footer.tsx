import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/StaticPages';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { ResellerPage } from './pages/ResellerPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PrivacyPage, TermsPage, ReturnsPage, ShippingPage, CollectionsPage, CategoryPage } from './pages/PolicyPages';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

function OrderSuccessPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-500/20 flex items-center justify-center">
          <svg className="w-10 h-10 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-serif mb-4">Order Placed!</h1>
        <p className="text-gray-400 mb-8">Thank you for your order. You will receive a confirmation via email and SMS.</p>
        <a href="/shop" className="btn-primary">Continue Shopping</a>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route path="shop/:collection" element={<ShopPage />} />
                <Route path="product/:slug" element={<ProductPage />} />
                <Route path="category/:slug" element={<ShopPage />} />
                <Route path="collection/:slug" element={<ShopPage />} />
                <Route path="best-sellers" element={<ShopPage />} />
                <Route path="new-arrivals" element={<ShopPage />} />
                <Route path="collections" element={<CollectionsPage />} />
                <Route path="categories" element={<CategoryPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="faq" element={<FAQPage />} />
                <Route path="privacy" element={<PrivacyPage />} />
                <Route path="terms" element={<TermsPage />} />
                <Route path="returns" element={<ReturnsPage />} />
                <Route path="shipping" element={<ShippingPage />} />
                <Route path="reseller" element={<ResellerPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="order-success" element={<OrderSuccessPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
