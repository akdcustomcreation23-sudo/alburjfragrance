import React from 'react';

export function PrivacyPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="bg-brand-charcoal py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-serif mb-4">Privacy Policy</h1>
          <p className="text-gray-400">Last updated: January 2024</p>
        </div>
      </div>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-12">
        <div className="prose prose-invert max-w-none">
          <h2>1. Information We Collect</h2>
          <p className="text-gray-300">We collect information you provide directly to us, including:</p>
          <ul className="text-gray-300">
            <li>Name, email address, phone number</li>
            <li>Shipping and billing addresses</li>
            <li>Payment information (processed securely via our payment partners)</li>
            <li>Order history and preferences</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p className="text-gray-300">We use the information we collect to:</p>
          <ul className="text-gray-300">
            <li>Process and fulfill your orders</li>
            <li>Send order confirmations and shipping updates</li>
            <li>Respond to your inquiries and support requests</li>
            <li>Send promotional communications (with your consent)</li>
            <li>Improve our website and services</li>
          </ul>

          <h2>3. Information Security</h2>
          <p className="text-gray-300">
            We implement appropriate security measures to protect your personal information.
            All payment transactions are encrypted using SSL technology.
          </p>

          <h2>4. Cookies</h2>
          <p className="text-gray-300">
            We use cookies to enhance your browsing experience, analyze site traffic,
            and personalize content. You can manage cookie preferences in your browser settings.
          </p>

          <h2>5. Third-Party Services</h2>
          <p className="text-gray-300">
            We may share your information with trusted third parties who assist us in operating
            our website and conducting our business, such as payment processors and shipping carriers.
          </p>

          <h2>6. Contact Us</h2>
          <p className="text-gray-300">
            If you have any questions about this Privacy Policy, please contact us at
            info@alburjfragrance.com or +92 300 123 4567.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="bg-brand-charcoal py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-serif mb-4">Terms & Conditions</h1>
          <p className="text-gray-400">Last updated: January 2024</p>
        </div>
      </div>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-12">
        <div className="prose prose-invert max-w-none">
          <h2>1. Agreement to Terms</h2>
          <p className="text-gray-300">
            By accessing or using Alburj Fragrance website, you agree to be bound by these
            Terms and Conditions. If you disagree with any part of these terms, you may
            not access the service.
          </p>

          <h2>2. Products</h2>
          <p className="text-gray-300">
            All products are subject to availability. We reserve the right to discontinue
            any product at any time. Product images are for illustration purposes only
            and may differ slightly from actual products.
          </p>

          <h2>3. Pricing</h2>
          <p className="text-gray-300">
            All prices are listed in Pakistani Rupees (PKR) and are inclusive of applicable
            taxes unless otherwise stated. We reserve the right to modify prices at any
            time without prior notice.
          </p>

          <h2>4. Orders</h2>
          <p className="text-gray-300">
            We reserve the right to refuse any order for any reason. When you place an
            order, you represent that the information provided is accurate and that you
            are authorized to use the payment method.
          </p>

          <h2>5. Intellectual Property</h2>
          <p className="text-gray-300">
            All content on this website, including text, images, logos, and graphics,
            is the property of Alburj Fragrance and is protected by copyright laws.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p className="text-gray-300">
            Alburj Fragrance shall not be liable for any indirect, incidental, special,
            or consequential damages arising from your use of our products or services.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ReturnsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="bg-brand-charcoal py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-serif mb-4">Return Policy</h1>
          <p className="text-gray-400">Your satisfaction is our priority</p>
        </div>
      </div>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-12">
        <div className="prose prose-invert max-w-none">
          <h2>7-Day Return Window</h2>
          <p className="text-gray-300">
            We accept returns within 7 days of delivery for unopened products in their
            original packaging. Due to the nature of fragrance products, we cannot
            accept returns on opened or used products.
          </p>

          <h2>Eligible for Returns</h2>
          <ul className="text-gray-300">
            <li>Products that are damaged during shipping</li>
            <li>Wrong products delivered</li>
            <li>Defective products</li>
            <li>Unopened products in original packaging</li>
          </ul>

          <h2>Not Eligible for Returns</h2>
          <ul className="text-gray-300">
            <li>Opened products</li>
            <li>Products without original packaging</li>
            <li>Gift cards</li>
            <li>Products purchased during sales (exchange only)</li>
          </ul>

          <h2>How to Request a Return</h2>
          <p className="text-gray-300">
            Contact us via WhatsApp at +92 300 123 4567 or email returns@alburjfragrance.com
            with your order number and reason for return. We will respond within 24 hours
            with return instructions.
          </p>

          <h2>Refunds</h2>
          <p className="text-gray-300">
            Approved refunds are processed within 5-7 business days and credited to
            the original payment method. For cash on delivery orders, refunds are
            processed via bank transfer.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ShippingPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="bg-brand-charcoal py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-serif mb-4">Shipping Policy</h1>
          <p className="text-gray-400">Fast, reliable delivery across Pakistan</p>
        </div>
      </div>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-12">
        <div className="prose prose-invert max-w-none">
          <h2>Domestic Shipping (Pakistan)</h2>

          <h3>Standard Shipping</h3>
          <ul className="text-gray-300">
            <li>Delivery time: 2-4 business days</li>
            <li>Cost: PKR 150 or FREE on orders above PKR 5,000</li>
          </ul>

          <h3>Express Shipping</h3>
          <ul className="text-gray-300">
            <li>Delivery time: Next day (major cities)</li>
            <li>Cost: PKR 350</li>
          </ul>

          <h2>Cash on Delivery</h2>
          <p className="text-gray-300">
            We offer Cash on Delivery across Pakistan. Additional fee of PKR 50 applies.
            Please ensure someone is available to receive the package at the delivery address.
          </p>

          <h2>International Shipping</h2>
          <p className="text-gray-300">
            We ship to select international destinations including UAE, Saudi Arabia,
            UK, and USA. International shipping rates and delivery times vary by destination.
            Contact us for a custom quote.
          </p>

          <h2>Order Tracking</h2>
          <p className="text-gray-300">
            Once your order ships, you will receive a tracking number via SMS and email.
            Track your package through our courier partner's website.
          </p>

          <h2>Packaging</h2>
          <p className="text-gray-300">
            All orders are carefully packaged in premium boxes to ensure safe delivery.
            Each package includes product authenticity seals and care instructions.
          </p>
        </div>
      </div>
    </div>
  );
}

export function CollectionsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center mb-12">
        <h1 className="text-4xl font-serif mb-4">Collections</h1>
        <p className="text-gray-400">Explore our curated fragrance collections</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: 'Oud Collection', slug: 'oud-collection', desc: 'Luxurious oud fragrances', img: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=800' },
          { name: 'Summer Essentials', slug: 'summer-essentials', desc: 'Fresh and light for warm weather', img: 'https://images.pexels.com/photos/1263324/pexels-photo-1263324.jpeg?auto=compress&cs=tinysrgb&w=800' },
          { name: 'Best Sellers', slug: 'best-sellers', desc: 'Our most loved fragrances', img: 'https://images.pexels.com/photos/1198602/pexels-photo-1198602.jpeg?auto=compress&cs=tinysrgb&w=800' },
          { name: 'New Arrivals', slug: 'new-arrivals', desc: 'Latest additions to our collection', img: 'https://images.pexels.com/photos/1459316/pexels-photo-1459316.jpeg?auto=compress&cs=tinysrgb&w=800' },
          { name: 'Gift Sets', slug: 'gift-sets', desc: 'Perfect for any occasion', img: 'https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=800' },
        ].map(col => (
          <a
            key={col.slug}
            href={`/collection/${col.slug}`}
            className="group relative aspect-[4/3] rounded-xl overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${col.img})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-end justify-end p-6">
              <h3 className="text-2xl font-serif group-hover:text-gold-500 transition-colors">{col.name}</h3>
              <p className="text-gray-300">{col.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function CategoryPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 text-center">
      <h1 className="text-3xl font-serif mb-4">Categories</h1>
      <p className="text-gray-400">Browse products by category</p>
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        {['Fresh', 'Woody', 'Citrus', 'Oud', 'Sweet', 'Summer', 'Winter', 'Office', 'Formal', 'Signature Scents'].map(cat => (
          <a
            key={cat}
            href={`/category/${cat.toLowerCase().replace(' ', '-')}`}
            className="px-6 py-3 bg-brand-charcoal border border-brand-gray rounded-lg hover:border-gold-500 transition-colors"
          >
            {cat}
          </a>
        ))}
      </div>
    </div>
  );
}
