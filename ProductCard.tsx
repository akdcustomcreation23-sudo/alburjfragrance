import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search, User, ChevronDown, Crown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useCategories, useSearchProducts } from '../hooks/useData';
import { Product } from '../lib/supabase';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { toggleCart, totalItems } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const { data: categories } = useCategories();
  const { data: searchResults } = useSearchProducts(searchQuery);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
    {
      label: 'Categories',
      path: '/categories',
      children: categories?.map(c => ({ label: c.name, path: `/category/${c.slug}` })) || []
    },
    { label: 'Best Sellers', path: '/best-sellers' },
    { label: 'New Arrivals', path: '/new-arrivals' },
    { label: 'Reseller', path: '/reseller' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || !isHomePage
            ? 'bg-brand-black/95 backdrop-blur-md border-b border-brand-gray/50'
            : 'bg-transparent'
        }`}
      >
        {/* Top Bar */}
        <div className="bg-gold-500 text-brand-black text-xs py-2 text-center font-medium">
          Free shipping on orders above PKR 5,000 | Premium Quality Guaranteed
        </div>

        {/* Main Header */}
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="flex items-center">
                <Crown className="w-8 h-8 text-gold-500" />
                <span className="ml-2 font-serif text-2xl tracking-wider">
                  <span className="text-white">AL</span>
                  <span className="text-gold-500">BURJ</span>
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(1, 5).map(link => (
                <div
                  key={link.path}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(link.path)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`nav-link py-2 text-sm font-medium ${
                      location.pathname.startsWith(link.path) ? 'nav-link-active' : ''
                    }`}
                  >
                    {link.label}
                    {link.children && <ChevronDown className="inline-block w-4 h-4 ml-1" />}
                  </Link>
                  {link.children && activeDropdown === link.path && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-brand-charcoal border border-brand-gray rounded-lg shadow-xl py-2 animate-fade-in">
                      {link.children.map(child => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2 text-sm text-gray-300 hover:text-gold-500 hover:bg-brand-gray/50 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-gray-300 hover:text-gold-500 transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                to={user ? '/dashboard' : '/login'}
                className="p-2 text-gray-300 hover:text-gold-500 transition-colors"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </Link>

              <button
                onClick={toggleCart}
                className="relative p-2 text-gray-300 hover:text-gold-500 transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 text-brand-black text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden p-2 text-gray-300 hover:text-gold-500 transition-colors"
                aria-label="Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-brand-black/95 backdrop-blur-md animate-fade-in">
          <div className="container mx-auto px-4 pt-32">
            <div className="flex items-center justify-between mb-8">
              <div className="flex-1 max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
                <input
                  type="text"
                  placeholder="Search fragrances..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-brand-charcoal border border-gold-500/50 rounded-lg text-white text-lg focus:outline-none focus:border-gold-500"
                  autoFocus
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-8 right-8 p-2 text-gray-300 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {searchResults && searchResults.length > 0 && (
              <div className="max-w-2xl mx-auto space-y-4">
                {searchResults.map((product: Product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    className="flex items-center space-x-4 p-4 bg-brand-charcoal rounded-lg hover:bg-brand-gray/50 transition-colors"
                  >
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h4 className="text-white font-medium">{product.name}</h4>
                      <p className="text-gold-500">PKR {product.price.toLocaleString()}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-brand-black/80" onClick={() => setIsMenuOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-brand-charcoal border-l border-brand-gray animate-slide-in-right">
            <div className="flex items-center justify-between p-6 border-b border-brand-gray">
              <span className="font-serif text-xl">
                <span className="text-white">AL</span>
                <span className="text-gold-500">BURJ</span>
              </span>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 text-gray-300">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-6 space-y-4">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-lg text-gray-300 hover:text-gold-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-brand-gray my-6" />
              <Link
                to={user ? '/dashboard' : '/login'}
                className="block text-gold-500 font-medium"
              >
                {user ? 'My Account' : 'Sign In'}
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
