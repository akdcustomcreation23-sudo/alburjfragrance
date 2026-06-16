import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Database = {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Product>;
      };
      categories: {
        Row: Category;
        Insert: Omit<Category, 'id' | 'created_at'>;
        Update: Partial<Category>;
      };
      collections: {
        Row: Collection;
        Insert: Omit<Collection, 'id' | 'created_at'>;
        Update: Partial<Collection>;
      };
      customers: {
        Row: Customer;
        Insert: Omit<Customer, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Customer>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Order>;
      };
      order_items: {
        Row: OrderItem;
        Insert: Omit<OrderItem, 'id' | 'created_at'>;
        Update: Partial<OrderItem>;
      };
      reviews: {
        Row: Review;
        Insert: Omit<Review, 'id' | 'created_at'>;
        Update: Partial<Review>;
      };
      testimonials: {
        Row: Testimonial;
        Insert: Omit<Testimonial, 'id' | 'created_at'>;
        Update: Partial<Testimonial>;
      };
      faqs: {
        Row: FAQ;
        Insert: Omit<FAQ, 'id' | 'created_at'>;
        Update: Partial<FAQ>;
      };
      faq_categories: {
        Row: FAQCategory;
        Insert: Omit<FAQCategory, 'id' | 'created_at'>;
        Update: Partial<FAQCategory>;
      };
      coupons: {
        Row: Coupon;
        Insert: Omit<Coupon, 'id' | 'created_at'>;
        Update: Partial<Coupon>;
      };
      reseller_applications: {
        Row: ResellerApplication;
        Insert: Omit<ResellerApplication, 'id' | 'created_at'>;
        Update: Partial<ResellerApplication>;
      };
      newsletter_subscribers: {
        Row: NewsletterSubscriber;
        Insert: Omit<NewsletterSubscriber, 'id'>;
        Update: Partial<NewsletterSubscriber>;
      };
      contact_submissions: {
        Row: ContactSubmission;
        Insert: Omit<ContactSubmission, 'id' | 'created_at'>;
        Update: Partial<ContactSubmission>;
      };
      site_settings: {
        Row: SiteSettings;
        Insert: Omit<SiteSettings, 'id' | 'updated_at'>;
        Update: Partial<SiteSettings>;
      };
    };
  };
};

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  wholesale_price: number | null;
  compare_at_price: number | null;
  cost_price: number | null;
  sku: string | null;
  barcode: string | null;
  category_id: string | null;
  image_url: string;
  images: string[];
  top_notes: string[];
  heart_notes: string[];
  base_notes: string[];
  longevity_hours: number | null;
  projection_rating: number | null;
  sizes: ProductSize[];
  stock_quantity: number;
  low_stock_threshold: number;
  is_featured: boolean;
  is_best_seller: boolean;
  is_new_arrival: boolean;
  is_active: boolean;
  average_rating: number;
  review_count: number;
  total_sales: number;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductSize {
  size: string;
  price: number;
  sku?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
  created_at: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  banner_url: string | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export interface Customer {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  whatsapp_number: string | null;
  avatar_url: string | null;
  addresses: Address[];
  total_orders: number;
  total_spent: number;
  is_reseller: boolean;
  reseller_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id?: string;
  name: string;
  phone: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
  is_default?: boolean;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id: string | null;
  reseller_id: string | null;
  status: OrderStatus;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  coupon_code: string | null;
  shipping_address: Address;
  billing_address: Address | null;
  payment_method: string | null;
  payment_status: PaymentStatus;
  payment_details: Record<string, unknown> | null;
  notes: string | null;
  tracking_number: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = 'pending' | 'processing' | 'confirmed' | 'shipped' | 'delivered' | 'returned' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  variant: string | null;
  quantity: number;
  price: number;
  total: number;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  customer_id: string | null;
  rating: number;
  title: string | null;
  comment: string | null;
  is_verified_purchase: boolean;
  is_featured: boolean;
  helpful_count: number;
  created_at: string;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  customer_avatar: string | null;
  rating: number | null;
  comment: string;
  is_featured: boolean;
  display_order: number;
  created_at: string;
}

export interface FAQ {
  id: string;
  category_id: string | null;
  question: string;
  answer: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface FAQCategory {
  id: string;
  name: string;
  slug: string;
  display_order: number;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  min_order_amount: number | null;
  max_discount: number | null;
  usage_limit: number | null;
  used_count: number;
  valid_from: string;
  valid_until: string | null;
  is_active: boolean;
  created_at: string;
}

export interface ResellerApplication {
  id: string;
  customer_id: string | null;
  business_name: string | null;
  email: string;
  phone: string;
  whatsapp_number: string | null;
  country: string;
  city: string;
  social_media: Record<string, string>;
  website: string | null;
  expected_monthly_sales: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  referral_code: string | null;
  discount_tier: string;
  admin_notes: string | null;
  reviewed_at: string | null;
  reviewed_by: string | null;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  is_active: boolean;
  subscribed_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
}

export interface SiteSettings {
  id: number;
  site_name: string;
  site_tagline: string | null;
  logo_url: string | null;
  footer_logo_url: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  whatsapp_number: string | null;
  address: string | null;
  social_links: Record<string, string>;
  seo_defaults: Record<string, string>;
  shipping_settings: Record<string, unknown>;
  tax_settings: Record<string, unknown>;
  payment_settings: Record<string, unknown>;
  email_settings: Record<string, unknown>;
  whatsapp_settings: Record<string, unknown>;
  updated_at: string;
}

export interface CartItem {
  product: Product;
  size: ProductSize;
  quantity: number;
}
