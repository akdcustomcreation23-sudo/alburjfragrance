import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Share2, ChevronLeft, ChevronRight, Minus, Plus, ShoppingBag, MessageCircle, Truck, Shield, RotateCcw, ChevronDown, Check } from 'lucide-react';
import { useProduct, useRelatedProducts, useReviews } from '../hooks/useData';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { ProductSize } from '../lib/supabase';

export function ProductPage() {
  const { slug } = useParams();
  const { data: product, isLoading } = useProduct(slug || '');
  const { data: relatedProducts } = useRelatedProducts(
    product?.id || '',
    product?.category_id || null,
    8
  );
  const { addItem } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'notes' | 'reviews'>('description');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  useEffect(() => {
    if (product?.sizes && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  const handleAddToCart = () => {
    if (product && selectedSize) {
      addItem(product, selectedSize, quantity);
    }
  };

  const price = selectedSize?.price || product?.price || 0;

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="aspect-square bg-brand-charcoal rounded-lg animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-brand-charcoal rounded animate-pulse" />
            <div className="h-4 bg-brand-charcoal rounded w-1/2 animate-pulse" />
            <div className="h-6 bg-brand-charcoal rounded w-1/3 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-32 px-4 text-center">
        <h1 className="text-2xl font-serif mb-4">Product Not Found</h1>
        <p className="text-gray-400 mb-8">The product you're looking for doesn't exist.</p>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  const images = [product.image_url, ...(product.images || [])];
  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - price) / product.compare_at_price) * 100)
    : 0;

  const faqItems = [
    { q: "How long does this fragrance last?", a: `This fragrance lasts approximately ${product.longevity_hours || 8}+ hours on skin, with the scent evolving beautifully throughout the day.` },
    { q: "Is this fragrance suitable for daily wear?", a: "Absolutely! This versatile fragrance works perfectly for both daily wear and special occasions." },
    { q: "What is the projection like?", a: `The projection rating is ${product.projection_rating || 4}/5 - noticeable but not overwhelming, perfect for close interactions.` },
    { q: "What is your return policy?", a: "We offer a 7-day return policy for unopened products. Due to hygiene reasons, opened products cannot be returned unless defective." },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/shop" className="hover:text-white">Shop</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-brand-charcoal">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-sm font-semibold rounded">
                  -{discount}%
                </span>
              )}
              <button className="absolute top-4 right-4 p-3 bg-brand-black/50 rounded-full text-gray-400 hover:text-white transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                      i === selectedImage ? 'border-gold-500' : 'border-transparent hover:border-gold-500/50'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {product.category && (
                <Link
                  to={`/category/${product.category.slug}`}
                  className="text-gold-500 text-sm font-medium hover:text-gold-400"
                >
                  {product.category.name}
                </Link>
              )}
              <h1 className="text-3xl md:text-4xl font-serif mt-2">{product.name}</h1>

              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(product.average_rating || 0)
                          ? 'text-gold-500 fill-gold-500'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-400">
                  {product.average_rating?.toFixed(1)} ({product.review_count} reviews)
                </span>
              </div>
            </div>

            <p className="text-gray-300 text-lg">{product.short_description}</p>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <span className="text-3xl font-semibold text-gold-500">
                PKR {price.toLocaleString()}
              </span>
              {product.compare_at_price && product.compare_at_price > price && (
                <span className="text-xl text-gray-500 line-through">
                  PKR {product.compare_at_price.toLocaleString()}
                </span>
              )}
            </div>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <h3 className="font-medium mb-3">Size</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size.size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        selectedSize?.size === size.size
                          ? 'border-gold-500 bg-gold-500/10 text-gold-500'
                          : 'border-brand-gray hover:border-gold-500/50'
                      }`}
                    >
                      <span className="block text-sm">{size.size}</span>
                      <span className="block text-xs text-gray-400">
                        PKR {size.price.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <h3 className="font-medium mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-brand-gray rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-gray-400 hover:text-white"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-gray-400 hover:text-white"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-gray-500 text-sm">
                  {product.stock_quantity > 10
                    ? 'In Stock'
                    : product.stock_quantity > 0
                    ? `Only ${product.stock_quantity} left`
                    : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || product.stock_quantity === 0}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
              <a
                href={`https://wa.me/923001234567?text=I'm interested in ${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Order via WhatsApp
              </a>
            </div>

            {/* Longevity & Projection */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-brand-gray">
              <div className="bg-brand-charcoal p-4 rounded-lg">
                <h4 className="text-sm text-gray-400 mb-2">Longevity</h4>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-brand-gray rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-gold"
                      style={{ width: `${((product.longevity_hours || 8) / 24) * 100}%` }}
                    />
                  </div>
                  <span className="text-white font-medium">{product.longevity_hours || 8}h</span>
                </div>
              </div>
              <div className="bg-brand-charcoal p-4 rounded-lg">
                <h4 className="text-sm text-gray-400 mb-2">Projection</h4>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-brand-gray rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-gold"
                      style={{ width: `${((product.projection_rating || 4) / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-white font-medium">{product.projection_rating || 4}/5</span>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Truck className="w-4 h-4 text-gold-500" />
                Free shipping over PKR 5,000
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Shield className="w-4 h-4 text-gold-500" />
                Authenticity guaranteed
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <RotateCcw className="w-4 h-4 text-gold-500" />
                7-day returns
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-brand-gray">
            {(['description', 'notes', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  activeTab === tab
                    ? 'border-gold-500 text-gold-500'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 text-lg leading-relaxed">{product.description}</p>
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-brand-charcoal p-6 rounded-xl">
                  <h4 className="text-sm text-gray-400 mb-4">Top Notes</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.top_notes?.map((note, i) => (
                      <span key={i} className="px-3 py-1 bg-gold-500/10 text-gold-500 rounded-full text-sm">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-brand-charcoal p-6 rounded-xl">
                  <h4 className="text-sm text-gray-400 mb-4">Heart Notes</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.heart_notes?.map((note, i) => (
                      <span key={i} className="px-3 py-1 bg-brand-gray text-white rounded-full text-sm">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-brand-charcoal p-6 rounded-xl">
                  <h4 className="text-sm text-gray-400 mb-4">Base Notes</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.base_notes?.map((note, i) => (
                      <span key={i} className="px-3 py-1 bg-brand-darker text-gray-300 rounded-full text-sm">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center gap-8 mb-8">
                  <div className="text-center">
                    <div className="text-5xl font-serif text-gold-500">
                      {product.average_rating?.toFixed(1) || '0.0'}
                    </div>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.round(product.average_rating || 0)
                              ? 'text-gold-500 fill-gold-500'
                              : 'text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-gray-400 text-sm mt-1">
                      Based on {product.review_count} reviews
                    </div>
                  </div>
                </div>

                <div className="text-center py-8">
                  <p className="text-gray-400">No reviews yet. Be the first to review this product!</p>
                  <button className="btn-secondary mt-4">Write a Review</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-16">
          <h2 className="text-2xl font-serif mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-brand-charcoal rounded-lg border border-brand-gray">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-medium">{item.q}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                    openFAQ === i ? 'rotate-180' : ''
                  }`} />
                </button>
                {openFAQ === i && (
                  <div className="px-6 pb-6 text-gray-400">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-serif mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
