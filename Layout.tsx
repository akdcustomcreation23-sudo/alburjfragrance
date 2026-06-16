import React from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-brand-black/80" onClick={toggleCart} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-brand-charcoal border-l border-brand-gray animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-brand-gray">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-gold-500" />
            <h2 className="text-lg font-semibold">Shopping Cart ({totalItems})</h2>
          </div>
          <button onClick={toggleCart} className="p-2 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-600 mb-4" />
            <p className="text-gray-400 mb-2">Your cart is empty</p>
            <p className="text-gray-500 text-sm mb-6">Add some luxury fragrances to get started</p>
            <button onClick={toggleCart} className="btn-primary">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.map(item => (
                <div key={`${item.product.id}-${item.size.size}`} className="flex gap-4 p-4 bg-brand-gray/30 rounded-lg">
                  <img
                    src={item.product.image_url}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={toggleCart}
                      className="text-white font-medium hover:text-gold-500 line-clamp-1"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-gray-400 text-sm">{item.size.size}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size.size, item.quantity - 1)}
                          className="p-1 text-gray-400 hover:text-white"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-white w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size.size, item.quantity + 1)}
                          className="p-1 text-gray-400 hover:text-white"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-gold-500 font-medium">
                          PKR {(item.size.price * item.quantity).toLocaleString()}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id, item.size.size)}
                          className="p-1 text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-brand-gray space-y-4">
              <div className="flex items-center justify-between text-lg">
                <span className="text-gray-400">Subtotal</span>
                <span className="text-white font-semibold">PKR {subtotal.toLocaleString()}</span>
              </div>
              <p className="text-gray-500 text-sm">Shipping calculated at checkout</p>
              <Link
                to="/checkout"
                onClick={toggleCart}
                className="btn-primary w-full text-center"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/cart"
                onClick={toggleCart}
                className="btn-secondary w-full text-center"
              >
                View Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
