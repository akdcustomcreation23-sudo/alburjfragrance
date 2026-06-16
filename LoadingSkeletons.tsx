import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Mail, Phone, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal border-t border-brand-gray">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-brand-darker via-brand-charcoal to-brand-darker py-12">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h3 className="font-serif text-2xl mb-4">Subscribe to Our Newsletter</h3>
          <p className="text-gray-400 mb-6">
            Get exclusive offers, new arrivals, and fragrance tips delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-brand-black border border-brand-gray rounded-lg text-white placeholder-gray-500 focus:border-gold-500 focus:outline-none"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center mb-6">
              <Crown className="w-8 h-8 text-gold-500" />
              <span className="ml-2 font-serif text-2xl tracking-wider">
                <span className="text-white">AL</span>
                <span className="text-gold-500">BURJ</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Discover the art of luxury fragrance. Premium perfumes crafted for the discerning connoisseur.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-brand-gray rounded-full text-gray-400 hover:text-gold-500 hover:bg-brand-gray/80 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-brand-gray rounded-full text-gray-400 hover:text-gold-500 hover:bg-brand-gray/80 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-brand-gray rounded-full text-gray-400 hover:text-gold-500 hover:bg-brand-gray/80 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Shop All', path: '/shop' },
                { label: 'Best Sellers', path: '/best-sellers' },
                { label: 'New Arrivals', path: '/new-arrivals' },
                { label: 'Collections', path: '/collections' },
                { label: 'Gift Sets', path: '/category/gift-sets' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-6">Customer Service</h4>
            <ul className="space-y-3">
              {[
                { label: 'Contact Us', path: '/contact' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Shipping Policy', path: '/shipping' },
                { label: 'Return Policy', path: '/returns' },
                { label: 'Privacy Policy', path: '/privacy' },
                { label: 'Terms & Conditions', path: '/terms' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  123 Fragrance Boulevard,<br />
                  Karachi, Pakistan
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="tel:+923001234567" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  +92 300 123 4567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="mailto:info@alburjfragrance.com" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  info@alburjfragrance.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="https://wa.me/923001234567" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-gray py-6">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              {currentYear} Alburj Fragrance. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <span className="text-gray-500 text-sm">Payment Methods:</span>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-brand-gray rounded text-xs text-gray-300">Bank Transfer</span>
                <span className="px-3 py-1 bg-brand-gray rounded text-xs text-gray-300">JazzCash</span>
                <span className="px-3 py-1 bg-brand-gray rounded text-xs text-gray-300">EasyPaisa</span>
                <span className="px-3 py-1 bg-brand-gray rounded text-xs text-gray-300">COD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
