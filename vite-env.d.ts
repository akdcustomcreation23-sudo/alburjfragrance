import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import { useFAQs, useFAQCategories } from '../hooks/useData';

export function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [openItems, setOpenItems] = useState<number[]>([]);
  const { data: faqs } = useFAQs();
  const { data: categories } = useFAQCategories();

  const filteredFAQs = faqs?.filter(faq => {
    const matchesSearch = searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || faq.category?.slug === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (id: number) => {
    setOpenItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Header */}
      <div className="bg-brand-charcoal py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <HelpCircle className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h1 className="text-4xl font-serif mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-400">Find answers to common questions about our products and policies.</p>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl mt-12">
        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search for answers..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-brand-charcoal border border-brand-gray rounded-lg text-white focus:border-gold-500 focus:outline-none"
          />
        </div>

        {/* Category Tabs */}
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                !selectedCategory
                  ? 'bg-gold-500 text-brand-black'
                  : 'bg-brand-charcoal text-gray-400 hover:text-white'
              }`}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-gold-500 text-brand-black'
                    : 'bg-brand-charcoal text-gray-400 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* FAQs */}
        <div className="space-y-4">
          {filteredFAQs && filteredFAQs.length > 0 ? (
            filteredFAQs.map(faq => (
              <div
                key={faq.id}
                className="bg-brand-charcoal border border-brand-gray rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-medium pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                    openItems.includes(faq.id) ? 'rotate-180' : ''
                  }`} />
                </button>
                {openItems.includes(faq.id) && (
                  <div className="px-6 pb-6 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">No FAQs found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
