import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingBag, Eye, Quickview } from 'lucide-react';
import { Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  showBadges?: boolean;
  variant?: 'default' | 'large' | 'featured';
}

export function ProductCard({ product, showBadges = true, variant = 'default' }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addItem } = useCart();

  const minPrice = product.sizes && product.sizes.length > 0
    ? Math.min(...product.sizes.map(s => s.price))
    : product.price;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.sizes && product.sizes.length > 0) {
      const defaultSize = product.sizes[0];
      addItem(product, defaultSize, 1);
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - minPrice) / product.compare_at_price) * 100)
    : 0;

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative overflow-hidden rounded-xl bg-brand-charcoal border border-brand-gray transition-all duration-500 ${
        isHovered
          ? 'border-gold-500/50 shadow-xl shadow-gold-500/10 -translate-y-1'
          : 'hover:border-gold-500/30'
      }`}>
        {/* Skeleton loader */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-brand-gray animate-pulse" />
        )}

        {/* Badges */}
        {showBadges && (
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
            {product.is_new_arrival && (
              <span className="px-3 py-1.5 bg-gradient-gold text-brand-black text-xs font-bold rounded-full shadow-lg">
                NEW
              </span>
            )}
            {product.is_best_seller && (
              <span className="px-3 py-1.5 bg-white text-brand-black text-xs font-bold rounded-full shadow-lg">
                BESTSELLER
              </span>
            )}
            {discount > 0 && (
              <span className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg">
                -{discount}%
              </span>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className={`absolute top-3 right-3 z-10 flex flex-col gap-2 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}>
          <button
            onClick={handleLike}
            className={`p-2.5 rounded-full backdrop-blur-sm transition-all duration-300 ${
              isLiked
                ? 'bg-red-500 text-white'
                : 'bg-brand-black/60 text-gray-400 hover:text-red-500 hover:bg-brand-black/80'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Image */}
        <div className="aspect-square overflow-hidden relative">
          <img
            src={product.image_url}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            } ${isHovered ? 'scale-110' : 'scale-100'}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />

          {/* Gradient overlay on hover */}
          <div className={`absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />

          {/* Quick actions on hover */}
          <div className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <button
              onClick={handleQuickAdd}
              className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-brand-black font-semibold rounded-full hover:bg-gold-400 transition-colors shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="p-2.5 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stock indicator */}
        {product.stock_quantity <= 5 && product.stock_quantity > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-orange-500/90 text-white text-xs text-center py-1.5 font-medium">
            Only {product.stock_quantity} left - Order soon!
          </div>
        )}
      </div>

      {/* Info */}
      <div className="mt-4 space-y-2">
        {/* Category */}
        {product.category_id && (
          <p className="text-gold-500/70 text-xs uppercase tracking-wider">
            Premium Fragrance
          </p>
        )}

        <h3 className="text-white font-medium group-hover:text-gold-500 transition-colors duration-300 line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        {product.average_rating > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 transition-colors ${
                    i < Math.round(product.average_rating)
                      ? 'text-gold-500 fill-gold-500'
                      : 'text-gray-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-400 text-xs">
              {product.average_rating.toFixed(1)} ({product.review_count})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-gold-500 text-lg font-semibold">
            PKR {minPrice.toLocaleString()}
          </span>
          {product.compare_at_price && product.compare_at_price > minPrice && (
            <span className="text-gray-600 line-through text-sm">
              PKR {product.compare_at_price.toLocaleString()}
            </span>
          )}
        </div>

        {/* Longevity indicator */}
        {product.longevity_hours && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-16 h-1 bg-brand-gray rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-gold"
                style={{ width: `${Math.min((product.longevity_hours / 24) * 100, 100)}%` }}
              />
            </div>
            <span>{product.longevity_hours}h+</span>
          </div>
        )}
      </div>
    </Link>
  );
}
