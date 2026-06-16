import React from 'react';

export function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-xl bg-brand-charcoal border border-brand-gray" />
      <div className="mt-4 space-y-3">
        <div className="h-3 w-20 bg-brand-gray rounded" />
        <div className="h-5 w-3/4 bg-brand-gray rounded" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-3.5 h-3.5 bg-brand-gray rounded" />
          ))}
        </div>
        <div className="h-6 w-1/3 bg-brand-gray rounded" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[...Array(count)].map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <div className="space-y-4">
        <div className="aspect-square rounded-2xl bg-brand-charcoal animate-pulse" />
        <div className="flex gap-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-20 h-20 rounded-lg bg-brand-charcoal animate-pulse" />
          ))}
        </div>
      </div>
      <div className="space-y-6 animate-pulse">
        <div className="h-4 w-24 bg-brand-gray rounded" />
        <div className="h-10 w-3/4 bg-brand-gray rounded" />
        <div className="h-4 w-1/2 bg-brand-gray rounded" />
        <div className="h-20 w-full bg-brand-gray rounded" />
        <div className="h-8 w-1/3 bg-brand-gray rounded" />
        <div className="flex gap-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 w-24 bg-brand-gray rounded-lg" />
          ))}
        </div>
        <div className="h-12 w-full bg-brand-gray rounded" />
      </div>
    </div>
  );
}

export function TestimonialSkeleton() {
  return (
    <div className="bg-brand-black p-6 rounded-xl border border-brand-gray animate-pulse">
      <div className="h-8 w-8 bg-brand-gray rounded mb-4" />
      <div className="h-20 w-full bg-brand-gray rounded mb-4" />
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-brand-gray" />
        <div className="space-y-2">
          <div className="h-4 w-24 bg-brand-gray rounded" />
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-3 h-3 bg-brand-gray rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderSkeleton() {
  return (
    <div className="flex items-center justify-between p-4 bg-brand-darker rounded-lg animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded bg-brand-gray" />
        <div className="space-y-2">
          <div className="h-4 w-24 bg-brand-gray rounded" />
          <div className="h-3 w-20 bg-brand-gray rounded" />
        </div>
      </div>
      <div className="text-right space-y-2">
        <div className="h-4 w-16 bg-brand-gray rounded" />
        <div className="h-3 w-12 bg-brand-gray rounded" />
      </div>
    </div>
  );
}
