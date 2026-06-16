import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X, ChevronDown, Grid3X3, LayoutList } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useProducts, useCategories, useCollection } from '../hooks/useData';
import { Product } from '../lib/supabase';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'popular' | 'rating';

export function ShopPage() {
  const { collection: collectionSlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);

  const { data: allProducts, isLoading } = useProducts();
  const { data: categories } = useCategories();
  const { data: collection } = useCollection(collectionSlug || '');

  const pageTitle = collection?.name || 'All Products';
  const pageDescription = collection?.description || 'Discover our complete collection of premium luxury fragrances';

  const allNotes = useMemo(() => {
    const notes = new Set<string>();
    allProducts?.forEach(p => {
      [...(p.top_notes || []), ...(p.heart_notes || []), ...(p.base_notes || [])].forEach(n => notes.add(n));
    });
    return Array.from(notes).sort();
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    let products = collectionSlug
      ? allProducts?.filter(p => p.is_best_seller && collectionSlug === 'best-sellers' ||
                                p.is_new_arrival && collectionSlug === 'new-arrivals' || true)
      : allProducts;

    if (selectedCategories.length > 0) {
      products = products?.filter(p =>
        p.category_id && selectedCategories.includes(p.category_id)
      );
    }

    if (priceRange[0] > 0 || priceRange[1] < 50000) {
      products = products?.filter(p => {
        const price = p.price;
        return price >= priceRange[0] && price <= priceRange[1];
      });
    }

    if (selectedNotes.length > 0) {
      products = products?.filter(p => {
        const productNotes = [...(p.top_notes || []), ...(p.heart_notes || []), ...(p.base_notes || [])];
        return selectedNotes.some(note => productNotes.includes(note));
      });
    }

    if (sortBy === 'price-low') {
      products = products?.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      products = products?.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popular') {
      products = products?.sort((a, b) => (b.total_sales || 0) - (a.total_sales || 0));
    } else if (sortBy === 'rating') {
      products = products?.sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0));
    }

    return products;
  }, [allProducts, selectedCategories, priceRange, selectedNotes, sortBy, collectionSlug]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleNote = (note: string) => {
    setSelectedNotes(prev =>
      prev.includes(note)
        ? prev.filter(n => n !== note)
        : [...prev, note]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 50000]);
    setSelectedNotes([]);
  };

  const hasActiveFilters = selectedCategories.length > 0 || selectedNotes.length > 0 || priceRange[0] > 0 || priceRange[1] < 50000;

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Header */}
      <div className="bg-brand-charcoal py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-3xl md:text-4xl font-serif">{pageTitle}</h1>
          <p className="text-gray-400 mt-2">{pageDescription}</p>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Toolbar */}
        <div className="flex items-center justify-between py-6 border-b border-brand-gray">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-brand-charcoal border border-brand-gray rounded-lg hover:border-gold-500/50 lg:hidden"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-5 h-5 bg-gold-500 text-brand-black text-xs rounded-full flex items-center justify-center">
                  {selectedCategories.length + selectedNotes.length}
                </span>
              )}
            </button>
            <span className="text-gray-400">
              {filteredProducts?.length || 0} Products
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gold-500 text-brand-black' : 'text-gray-400 hover:text-white'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-gold-500 text-brand-black' : 'text-gray-400 hover:text-white'}`}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortOption)}
                className="appearance-none px-4 py-2 pr-10 bg-brand-charcoal border border-brand-gray rounded-lg text-white focus:border-gold-500 focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-8 mt-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-8">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 text-gold-500 text-sm hover:text-gold-400"
                >
                  <X className="w-4 h-4" />
                  Clear All Filters
                </button>
              )}

              {/* Categories */}
              <div>
                <h3 className="font-semibold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories?.map(cat => (
                    <label
                      key={cat.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.id)}
                        onChange={() => toggleCategory(cat.id)}
                        className="w-4 h-4 rounded border-brand-gray bg-brand-gray text-gold-500 focus:ring-gold-500/50"
                      />
                      <span className="text-gray-400 group-hover:text-white transition-colors">
                        {cat.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold mb-4">Price Range</h3>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={e => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                    className="w-24 px-3 py-2 bg-brand-charcoal border border-brand-gray rounded text-sm focus:border-gold-500 focus:outline-none"
                    placeholder="Min"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value) || 50000])}
                    className="w-24 px-3 py-2 bg-brand-charcoal border border-brand-gray rounded text-sm focus:border-gold-500 focus:outline-none"
                    placeholder="Max"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <h3 className="font-semibold mb-4">Fragrance Notes</h3>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
                  {allNotes.slice(0, 20).map(note => (
                    <button
                      key={note}
                      onClick={() => toggleNote(note)}
                      className={`px-3 py-1 rounded text-xs transition-colors ${
                        selectedNotes.includes(note)
                          ? 'bg-gold-500 text-brand-black'
                          : 'bg-brand-gray text-gray-400 hover:text-white'
                      }`}
                    >
                      {note}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="aspect-square bg-brand-charcoal rounded-lg animate-pulse" />
                ))}
              </div>
            ) : filteredProducts && filteredProducts.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-2 md:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-2">No products found</p>
                <p className="text-gray-500 text-sm mb-6">Try adjusting your filters</p>
                <button
                  onClick={clearFilters}
                  className="btn-secondary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-brand-black/80" onClick={() => setIsFilterOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-brand-charcoal overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-brand-gray">
              <h3 className="text-lg font-semibold">Filters</h3>
              <button onClick={() => setIsFilterOpen(false)} className="p-2 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <h4 className="font-medium mb-4">Categories</h4>
                <div className="space-y-2">
                  {categories?.map(cat => (
                    <label
                      key={cat.id}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.id)}
                        onChange={() => toggleCategory(cat.id)}
                        className="w-4 h-4 rounded border-brand-gray bg-brand-gray text-gold-500"
                      />
                      <span className="text-gray-400">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
