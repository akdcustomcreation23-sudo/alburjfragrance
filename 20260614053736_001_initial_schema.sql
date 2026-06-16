import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Shield, Truck, Star, ChevronRight, Play, Sparkles, ChevronLeft, Quote } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useProducts, useTestimonials, useCategories } from '../hooks/useData';
import { supabase } from '../lib/supabase';
import { Sparkles as SparklesIcon } from 'lucide-react';

export function HomePage() {
  const { data: featuredProducts } = useProducts({ featured: true, limit: 8 });
  const { data: bestSellers } = useProducts({ bestSeller: true, limit: 8 });
  const { data: newArrivals } = useProducts({ newArrival: true, limit: 8 });
  const { data: testimonials } = useTestimonials(true);
  const { data: categories } = useCategories();
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const quizQuestions = [
    { question: "What's your style?", options: ["Casual & Fresh", "Elegant & Sophisticated", "Bold & Dramatic", "Romantic & Soft"] },
    { question: "What season is it?", options: ["Spring", "Summer", "Autumn", "Winter"] },
    { question: "Your perfect occasion?", options: ["Daily Wear", "Office", "Special Events", "Date Night"] },
  ];

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert({ email: newsletterEmail });
      if (error) {
        if (error.code === '23505') {
          setNewsletterStatus('success');
        } else {
          setNewsletterStatus('error');
        }
      } else {
        setNewsletterStatus('success');
        setNewsletterEmail('');
      }
    } catch {
      setNewsletterStatus('error');
    }
  };

  return (
    <div className="bg-brand-black">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Curated For You</span>
            <h2 className="section-title mt-2">Featured Fragrances</h2>
            <p className="section-subtitle">Handpicked selections for the discerning connoisseur</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts?.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/shop" className="btn-secondary inline-flex items-center gap-2">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-brand-charcoal">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Most Loved</span>
            <h2 className="section-title mt-2">Best Sellers</h2>
            <p className="section-subtitle">The fragrances our customers can't stop talking about</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bestSellers?.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/best-sellers" className="btn-secondary inline-flex items-center gap-2">
              View All Best Sellers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Just Arrived</span>
            <h2 className="section-title mt-2">New Arrivals</h2>
            <p className="section-subtitle">Fresh additions to our collection</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newArrivals?.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-20 bg-gradient-to-b from-brand-charcoal to-brand-black">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Find Your Scent</span>
            <h2 className="section-title mt-2">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories?.slice(0, 10).map(category => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group relative aspect-square rounded-lg overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent z-10" />
                <div className="absolute inset-0 bg-brand-gray/30 group-hover:bg-brand-gray/50 transition-colors" />
                <div className="absolute inset-0 flex items-end justify-center p-4 z-20">
                  <h3 className="text-white font-serif text-lg group-hover:text-gold-500 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Fragrance Finder Quiz */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-darker">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <SparklesIcon className="w-10 h-10 text-gold-500 mx-auto mb-4" />
            <h2 className="section-title">Fragrance Finder</h2>
            <p className="section-subtitle">Answer a few questions and we'll recommend your perfect scent</p>
          </div>

          {quizStep < quizQuestions.length ? (
            <div className="bg-brand-charcoal rounded-2xl p-8 border border-brand-gray">
              <div className="flex justify-center gap-2 mb-8">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 w-12 rounded-full ${
                      i <= quizStep ? 'bg-gold-500' : 'bg-brand-gray'
                    }`}
                  />
                ))}
              </div>
              <h3 className="text-2xl font-serif text-center mb-8">
                {quizQuestions[quizStep].question}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {quizQuestions[quizStep].options.map(option => (
                  <button
                    key={option}
                    onClick={() => {
                      setQuizAnswers(prev => ({ ...prev, [quizStep]: option }));
                      setQuizStep(prev => prev + 1);
                    }}
                    className={`p-4 rounded-lg border text-left transition-all ${
                      quizAnswers[quizStep] === option
                        ? 'border-gold-500 bg-gold-500/10'
                        : 'border-brand-gray bg-brand-gray/20 hover:border-gold-500/50'
                    }`}
                  >
                    <span className="text-white font-medium">{option}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-brand-charcoal rounded-2xl p-8 border border-gold-500 text-center">
              <Sparkles className="w-12 h-12 text-gold-500 mx-auto mb-4" />
              <h3 className="text-2xl font-serif mb-4">Perfect Matches For You!</h3>
              <p className="text-gray-400 mb-6">Based on your preferences, we recommend:</p>
              <Link to="/shop" className="btn-primary">
                View Your Recommendations
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Our Promise</span>
            <h2 className="section-title mt-2">Why Choose Alburj Fragrance</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: 'Premium Quality',
                description: 'Handcrafted with the finest ingredients sourced from around the world.'
              },
              {
                icon: Shield,
                title: 'Authenticity Guaranteed',
                description: 'Every bottle comes with an authenticity seal and quality assurance.'
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                description: 'Free shipping on orders over PKR 5,000 with next-day delivery in major cities.'
              },
              {
                icon: Star,
                title: 'Expert Support',
                description: 'Our fragrance experts are here to help you find your perfect scent.'
              }
            ].map((item, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-xl bg-brand-charcoal border border-brand-gray hover:border-gold-500/30 transition-colors"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-brand-charcoal">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Customer Love</span>
            <h2 className="section-title mt-2">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials?.slice(0, 6).map(testimonial => (
              <div
                key={testimonial.id}
                className="bg-brand-black p-6 rounded-xl border border-brand-gray"
              >
                <Quote className="w-8 h-8 text-gold-500/30 mb-4" />
                <p className="text-gray-300 mb-4 italic">{testimonial.comment}</p>
                <div className="flex items-center gap-3">
                  {testimonial.customer_avatar && (
                    <img
                      src={testimonial.customer_avatar}
                      alt={testimonial.customer_name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h4 className="font-medium">{testimonial.customer_name}</h4>
                    {testimonial.rating && (
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < testimonial.rating ? 'text-gold-500 fill-gold-500' : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reseller CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-darker to-brand-charcoal" />
            <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=1200')] opacity-10 bg-cover bg-center" />
            <div className="relative z-10 p-12 md:p-20">
              <div className="max-w-xl">
                <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Business Opportunity</span>
                <h2 className="text-3xl md:text-4xl font-serif mt-4 mb-6">
                  Become a Reseller Partner
                </h2>
                <p className="text-gray-300 mb-8">
                  Join our reseller program and enjoy wholesale pricing up to 40% off, exclusive products,
                  and dedicated support. Perfect for fragrance shops, online sellers, and entrepreneurs.
                </p>
                <Link to="/reseller" className="btn-primary inline-flex items-center gap-2">
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-brand-charcoal">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <SparklesIcon className="w-10 h-10 text-gold-500 mx-auto mb-4" />
          <h2 className="section-title">Stay in the Loop</h2>
          <p className="text-gray-400 mb-8">
            Subscribe to receive exclusive offers, new arrivals, and fragrance tips.
          </p>
          {newsletterStatus === 'success' ? (
            <div className="bg-gold-500/10 border border-gold-500 rounded-lg p-6">
              <p className="text-gold-500 font-medium">Thank you for subscribing!</p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-4 bg-brand-black border border-brand-gray rounded-lg text-white placeholder-gray-500 focus:border-gold-500 focus:outline-none"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = [
    {
      title: "Royal Oud Essence",
      subtitle: "Majestic oud and saffron luxury",
      description: "Experience the pinnacle of oriental craftsmanship",
      image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=1600",
      link: "/product/royal-oud-essence",
      price: "PKR 299,999"
    },
    {
      title: "Golden Amber",
      subtitle: "Warm amber with precious resins",
      description: "Sensuous sophistication for the modern connoisseur",
      image: "https://images.pexels.com/photos/1198602/pexels-photo-1198602.jpeg?auto=compress&cs=tinysrgb&w=1600",
      link: "/product/golden-amber",
      price: "PKR 189,999"
    },
    {
      title: "Signature Noir",
      subtitle: "The Alburj signature scent",
      description: "An original creation featuring rare ingredients",
      image: "https://images.pexels.com/photos/1459316/pexels-photo-1459316.jpeg?auto=compress&cs=tinysrgb&w=1600",
      link: "/product/signature-noir",
      price: "PKR 349,999"
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide(prev => (prev + 1) % slides.length);
        setIsAnimating(false);
      }, 500);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Background Slides with Ken Burns effect */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-all duration-1000 ${
            i === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms]"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: i === currentSlide ? 'scale(1.05)' : 'scale(1)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-brand-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/50 via-transparent to-transparent" />
        </div>
      ))}

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold-500/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl w-full">
          <div className="max-w-xl">
            <div className={`transition-all duration-700 ${isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/30 backdrop-blur-sm text-gold-500 text-sm font-medium rounded mb-6">
                <Sparkles className="w-4 h-4" />
                Premium Luxury Fragrances
              </span>
            </div>

            <h1 className={`text-4xl md:text-5xl lg:text-7xl font-serif mb-4 transition-all duration-700 delay-100 ${
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            }`}>
              {slides[currentSlide].title}
            </h1>

            <p className={`text-xl md:text-2xl text-gold-500 mb-3 font-light tracking-wide transition-all duration-700 delay-200 ${
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            }`}>
              {slides[currentSlide].subtitle}
            </p>

            <p className={`text-gray-300 text-lg mb-6 transition-all duration-700 delay-300 ${
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            }`}>
              {slides[currentSlide].description}
            </p>

            <div className={`text-2xl font-semibold text-white mb-8 transition-all duration-700 delay-400 ${
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            }`}>
              {slides[currentSlide].price}
            </div>

            <div className={`flex flex-wrap gap-4 transition-all duration-700 delay-500 ${
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            }`}>
              <Link
                to={slides[currentSlide].link}
                className="group btn-primary inline-flex items-center gap-2"
              >
                Discover Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/shop" className="btn-secondary">
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Product preview cards on the right side */}
          <div className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2">
            <div className={`flex flex-col gap-4 transition-all duration-700 delay-300 ${
              isAnimating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'
            }`}>
              {slides.map((slide, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`group relative w-48 p-3 rounded-lg border backdrop-blur-sm transition-all ${
                    i === currentSlide
                      ? 'bg-gold-500/10 border-gold-500/50'
                      : 'bg-brand-black/50 border-brand-gray hover:border-gold-500/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-1 h-12 rounded-full transition-colors ${
                      i === currentSlide ? 'bg-gold-500' : 'bg-brand-gray'
                    }`} />
                    <div className="text-left">
                      <p className={`text-sm font-medium ${i === currentSlide ? 'text-gold-500' : 'text-gray-400'}`}>
                        {slide.title}
                      </p>
                      <p className="text-xs text-gray-500">{slide.price}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1 rounded-full transition-all ${
              i === currentSlide
                ? 'w-12 bg-gold-500'
                : 'w-6 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 right-12 z-20 hidden md:flex flex-col items-center">
        <div className="flex flex-col items-center gap-3 animate-pulse">
          <span className="text-gray-400 text-xs tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-6 h-10 rounded-full border border-gold-500/50 flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold-500 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
