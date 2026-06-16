@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    @apply font-sans text-gray-100 bg-brand-black;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-serif font-medium;
  }

  ::-webkit-scrollbar {
    @apply w-2;
  }

  ::-webkit-scrollbar-track {
    @apply bg-brand-charcoal;
  }

  ::-webkit-scrollbar-thumb {
    @apply bg-gold-500/50 rounded-full;
  }

  ::-webkit-scrollbar-thumb:hover {
    @apply bg-gold-500;
  }

  ::selection {
    @apply bg-gold-500/30 text-white;
  }

  /* Safe area for mobile */
  @supports (padding: max(0px)) {
    body {
      padding-left: max(0px, env(safe-area-inset-left));
      padding-right: max(0px, env(safe-area-inset-right));
      padding-bottom: max(0px, env(safe-area-inset-bottom));
    }
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center px-6 py-3 bg-gradient-gold text-brand-black font-semibold rounded-md transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100;
  }

  .btn-secondary {
    @apply inline-flex items-center justify-center px-6 py-3 border border-gold-500 text-gold-500 font-medium rounded-md transition-all duration-300 hover:bg-gold-500/10;
  }

  .btn-dark {
    @apply inline-flex items-center justify-center px-6 py-3 bg-brand-charcoal text-white font-medium rounded-md border border-brand-gray transition-all duration-300 hover:border-gold-500/50;
  }

  .btn-sm {
    @apply px-4 py-2 text-sm;
  }

  .btn-lg {
    @apply px-8 py-4 text-lg;
  }

  .input-field {
    @apply w-full px-4 py-3 bg-brand-charcoal border border-brand-gray rounded-md text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/50 transition-all;
  }

  .input-error {
    @apply border-red-500 focus:border-red-500 focus:ring-red-500/50;
  }

  .card {
    @apply bg-brand-charcoal border border-brand-gray rounded-lg overflow-hidden transition-all duration-300 hover:border-gold-500/30;
  }

  .card-hover {
    @apply hover:shadow-xl hover:shadow-gold-500/5 hover:-translate-y-0.5;
  }

  .section-title {
    @apply text-3xl md:text-4xl font-serif text-white mb-4;
  }

  .section-subtitle {
    @apply text-gray-400 text-lg max-w-2xl mx-auto;
  }

  .gold-text {
    @apply text-gold-500;
  }

  .gold-gradient-text {
    @apply bg-gradient-gold bg-clip-text text-transparent;
  }

  .nav-link {
    @apply relative text-gray-300 hover:text-white transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gold-500 after:transition-all after:duration-200 hover:after:w-full;
  }

  .nav-link-active {
    @apply text-white after:w-full;
  }

  /* Badge styles */
  .badge {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium;
  }

  .badge-gold {
    @apply bg-gold-500/20 text-gold-500 border border-gold-500/30;
  }

  .badge-success {
    @apply bg-green-500/20 text-green-500;
  }

  .badge-error {
    @apply bg-red-500/20 text-red-500;
  }

  /* Skeleton loading */
  .skeleton {
    @apply bg-brand-gray animate-pulse rounded;
  }

  /* Focus visible */
  .focus-ring {
    @apply focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }

  .animate-shimmer {
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }

  /* Hide scrollbar but keep functionality */
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }

  /* Line clamp utilities */
  .line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }

  .line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .line-clamp-3 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  /* Aspect ratio utilities */
  .aspect-product {
    aspect-ratio: 1 / 1;
  }

  .aspect-banner {
    aspect-ratio: 16 / 9;
  }

  /* Safe padding for fixed elements */
  .pb-safe {
    padding-bottom: env(safe-area-inset-bottom, 0);
  }

  .pt-safe {
    padding-top: env(safe-area-inset-top, 0);
  }
}
