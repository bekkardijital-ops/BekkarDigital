import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name_ar: string;
          name_en: string;
          name_tr: string;
          description_ar?: string;
          description_en?: string;
          description_tr?: string;
          image_url?: string;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
      };
      products: {
        Row: {
          id: string;
          category_id?: string;
          name_ar: string;
          name_en: string;
          name_tr: string;
          description_ar?: string;
          description_en?: string;
          description_tr?: string;
          short_description_ar?: string;
          short_description_en?: string;
          short_description_tr?: string;
          price: number;
          discount_price?: number;
          image_url?: string;
          gallery_images: any[];
          file_url?: string;
          file_size_mb?: number;
          download_limit: number;
          is_bestseller: boolean;
          is_featured: boolean;
          is_active: boolean;
          views_count: number;
          sales_count: number;
          created_at: string;
          updated_at: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id?: string;
          email: string;
          first_name: string;
          last_name: string;
          phone?: string;
          total_amount: number;
          payment_status: string;
          payment_method?: string;
          transaction_id?: string;
          shipping_company_id?: string;
          notes?: string;
          created_at: string;
          updated_at: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          product_id?: string;
          user_id?: string;
          name: string;
          email: string;
          rating: number;
          comment?: string;
          is_approved: boolean;
          created_at: string;
        };
      };
      shipping_companies: {
        Row: {
          id: string;
          name_ar: string;
          name_en: string;
          name_tr: string;
          description_ar?: string;
          description_en?: string;
          description_tr?: string;
          logo_url?: string;
          website_url?: string;
          phone?: string;
          email?: string;
          is_active: boolean;
          sort_order: number;
          created_at: string;
        };
      };
      social_media_links: {
        Row: {
          id: string;
          platform: string;
          url: string;
          icon_class?: string;
          is_active: boolean;
          sort_order: number;
          created_at: string;
        };
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value_ar?: string;
          value_en?: string;
          value_tr?: string;
          type: string;
          updated_at: string;
        };
      };
    };
  };
};
