import { useQuery } from '@tanstack/react-query';
import { supabase, Product, Category, Collection, Testimonial, FAQ, FAQCategory, SiteSettings } from '../lib/supabase';

export function useProducts(options?: {
  category?: string;
  collection?: string;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  limit?: number;
}) {
  return useQuery({
    queryKey: ['products', options],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (options?.category) {
        const { data: cat } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', options.category)
          .single();
        if (cat) {
          query = query.eq('category_id', cat.id);
        }
      }

      if (options?.featured) {
        query = query.eq('is_featured', true);
      }

      if (options?.bestSeller) {
        query = query.eq('is_best_seller', true);
      }

      if (options?.newArrival) {
        query = query.eq('is_new_arrival', true);
      }

      if (options?.limit) {
        query = query.limit(options.limit);
      }

      if (options?.collection) {
        const { data: coll } = await supabase
          .from('collections')
          .select('id')
          .eq('slug', options.collection)
          .single();
        if (coll) {
          const { data: productIds } = await supabase
            .from('product_collections')
            .select('product_id')
            .eq('collection_id', coll.id);
          const ids = productIds?.map(p => p.product_id) || [];
          query = query.in('id', ids);
        }
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as (Product & { category: Category })[];
    },
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('slug', slug)
        .eq('is_active', true)
        .single();
      if (error) throw error;
      return data as Product & { category: Category };
    },
    enabled: !!slug,
  });
}

export function useRelatedProducts(productId: string, categoryId: string | null, limit = 8) {
  return useQuery({
    queryKey: ['related-products', productId, categoryId],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .neq('id', productId)
        .limit(limit);

      if (categoryId) {
        query = query.eq('category_id', categoryId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Product[];
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order');
      if (error) throw error;
      return data as Category[];
    },
  });
}

export function useCollections() {
  return useQuery({
    queryKey: ['collections'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('collections')
        .select('*')
        .eq('is_active', true)
        .order('display_order');
      if (error) throw error;
      return data as Collection[];
    },
  });
}

export function useCollection(slug: string) {
  return useQuery({
    queryKey: ['collection', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('collections')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .single();
      if (error) throw error;
      return data as Collection;
    },
    enabled: !!slug,
  });
}

export function useTestimonials(featured = false) {
  return useQuery({
    queryKey: ['testimonials', featured],
    queryFn: async () => {
      let query = supabase.from('testimonials').select('*').order('display_order');
      if (featured) {
        query = query.eq('is_featured', true);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data as Testimonial[];
    },
  });
}

export function useFAQs(categorySlug?: string) {
  return useQuery({
    queryKey: ['faqs', categorySlug],
    queryFn: async () => {
      let query = supabase
        .from('faqs')
        .select('*, category:faq_categories(*)')
        .eq('is_active', true)
        .order('display_order');

      if (categorySlug) {
        const { data: cat } = await supabase
          .from('faq_categories')
          .select('id')
          .eq('slug', categorySlug)
          .single();
        if (cat) {
          query = query.eq('category_id', cat.id);
        }
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as (FAQ & { category: FAQCategory })[];
    },
  });
}

export function useFAQCategories() {
  return useQuery({
    queryKey: ['faq-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('faq_categories')
        .select('*')
        .order('display_order');
      if (error) throw error;
      return data as FAQCategory[];
    },
  });
}

export function useSiteSettings() {
  return useQuery({
    queryKey: ['site-settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 1)
        .single();
      if (error) throw error;
      return data as SiteSettings;
    },
  });
}

export function useSearchProducts(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: async () => {
      if (!query.trim()) return [];
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
        .limit(10);
      if (error) throw error;
      return data as Product[];
    },
    enabled: query.length > 2,
  });
}
