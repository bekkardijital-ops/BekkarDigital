/*
# Initial Database Schema for Bekkar Digital E-commerce Platform
Complete database setup for digital products marketplace with multi-language support

## Query Description: 
This migration creates the complete database structure for a digital products e-commerce platform. It includes tables for categories, products, users, orders, reviews, and shipping options with support for multiple languages (Arabic, English, Turkish). This is a safe initial setup operation that creates new tables without affecting any existing data.

## Metadata:
- Schema-Category: "Safe"
- Impact-Level: "Low"
- Requires-Backup: false
- Reversible: true

## Structure Details:
- Categories table with multi-language support
- Products table for digital items
- Orders and order_items tables
- Reviews and ratings system
- Shipping companies table
- Admin users table
- Social media links table

## Security Implications:
- RLS Status: Enabled on all tables
- Policy Changes: Yes - Creating new RLS policies
- Auth Requirements: Supabase Auth integration for users

## Performance Impact:
- Indexes: Added for foreign keys and search fields
- Triggers: None initially
- Estimated Impact: Minimal - initial setup only
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories table with multi-language support
CREATE TABLE categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    name_tr TEXT NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    description_tr TEXT,
    image_url TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    category_id UUID REFERENCES categories(id),
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    name_tr TEXT NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    description_tr TEXT,
    short_description_ar TEXT,
    short_description_en TEXT,
    short_description_tr TEXT,
    price DECIMAL(10,2) NOT NULL,
    discount_price DECIMAL(10,2),
    image_url TEXT,
    gallery_images JSONB DEFAULT '[]',
    file_url TEXT, -- URL to the digital file
    file_size_mb DECIMAL(10,2),
    download_limit INTEGER DEFAULT 5,
    is_bestseller BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    views_count INTEGER DEFAULT 0,
    sales_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    email TEXT NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT,
    total_amount DECIMAL(10,2) NOT NULL,
    payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
    payment_method TEXT,
    transaction_id TEXT,
    shipping_company_id UUID,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items table
CREATE TABLE order_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    quantity INTEGER NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    download_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    is_approved BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shipping companies table
CREATE TABLE shipping_companies (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    name_tr TEXT NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    description_tr TEXT,
    logo_url TEXT,
    website_url TEXT,
    phone TEXT,
    email TEXT,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admin users table
CREATE TABLE admin_users (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) UNIQUE,
    role TEXT DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'editor')),
    permissions JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Social media links table
CREATE TABLE social_media_links (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    platform TEXT NOT NULL,
    url TEXT NOT NULL,
    icon_class TEXT,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Site settings table
CREATE TABLE site_settings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    key TEXT UNIQUE NOT NULL,
    value_ar TEXT,
    value_en TEXT,
    value_tr TEXT,
    type TEXT DEFAULT 'text' CHECK (type IN ('text', 'number', 'boolean', 'json')),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_products_is_bestseller ON products(is_bestseller);
CREATE INDEX idx_products_is_featured ON products(is_featured);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_reviews_product_id ON reviews(product_id);
CREATE INDEX idx_reviews_is_approved ON reviews(is_approved);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipping_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_media_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Categories: Public read access
CREATE POLICY "Categories are viewable by everyone" ON categories
    FOR SELECT USING (is_active = true);

CREATE POLICY "Categories are editable by admins" ON categories
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE user_id = auth.uid() AND is_active = true
        )
    );

-- Products: Public read access for active products
CREATE POLICY "Products are viewable by everyone" ON products
    FOR SELECT USING (is_active = true);

CREATE POLICY "Products are editable by admins" ON products
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE user_id = auth.uid() AND is_active = true
        )
    );

-- Orders: Users can only see their own orders
CREATE POLICY "Users can view their own orders" ON orders
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders" ON orders
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all orders" ON orders
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE user_id = auth.uid() AND is_active = true
        )
    );

-- Order items: Based on order access
CREATE POLICY "Users can view their order items" ON order_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM orders 
            WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create order items" ON order_items
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM orders 
            WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
        )
    );

-- Reviews: Public read for approved, users can manage their own
CREATE POLICY "Approved reviews are viewable by everyone" ON reviews
    FOR SELECT USING (is_approved = true);

CREATE POLICY "Users can create reviews" ON reviews
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can edit their own reviews" ON reviews
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all reviews" ON reviews
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE user_id = auth.uid() AND is_active = true
        )
    );

-- Shipping companies: Public read access
CREATE POLICY "Shipping companies are viewable by everyone" ON shipping_companies
    FOR SELECT USING (is_active = true);

CREATE POLICY "Shipping companies are editable by admins" ON shipping_companies
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE user_id = auth.uid() AND is_active = true
        )
    );

-- Social media links: Public read access
CREATE POLICY "Social media links are viewable by everyone" ON social_media_links
    FOR SELECT USING (is_active = true);

CREATE POLICY "Social media links are editable by admins" ON social_media_links
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE user_id = auth.uid() AND is_active = true
        )
    );

-- Site settings: Public read access
CREATE POLICY "Site settings are viewable by everyone" ON site_settings
    FOR SELECT USING (true);

CREATE POLICY "Site settings are editable by admins" ON site_settings
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM admin_users 
            WHERE user_id = auth.uid() AND is_active = true
        )
    );

-- Insert default data

-- Default categories
INSERT INTO categories (name_ar, name_en, name_tr, description_ar, description_en, description_tr, sort_order) VALUES
('كتب تطوير الذات', 'Self Development Books', 'Kişisel Gelişim Kitapları', 'كتب لتطوير الذات والشخصية', 'Books for personal development and growth', 'Kişisel gelişim ve büyüme kitapları', 1),
('كتب التكنولوجيا', 'Technology Books', 'Teknoloji Kitapları', 'كتب حول التكنولوجيا والبرمجة', 'Books about technology and programming', 'Teknoloji ve programlama kitapları', 2),
('كتب الأعمال', 'Business Books', 'İş Kitapları', 'كتب إدارة الأعمال والتجارة', 'Business management and commerce books', 'İş yönetimi ve ticaret kitapları', 3),
('كتب التصميم', 'Design Books', 'Tasarım Kitapları', 'كتب التصميم الجرافيكي والإبداع', 'Graphic design and creativity books', 'Grafik tasarım ve yaratıcılık kitapları', 4),
('كتب التسويق', 'Marketing Books', 'Pazarlama Kitapları', 'كتب التسويق الرقمي والإعلان', 'Digital marketing and advertising books', 'Dijital pazarlama ve reklam kitapları', 5);

-- Default shipping companies
INSERT INTO shipping_companies (name_ar, name_en, name_tr, description_ar, description_en, description_tr, sort_order) VALUES
('البريد السريع', 'Express Mail', 'Hızlı Posta', 'خدمة البريد السريع', 'Express mail service', 'Hızlı posta hizmeti', 1),
('الشحن المحلي', 'Local Shipping', 'Yerel Kargo', 'شركة الشحن المحلية', 'Local shipping company', 'Yerel kargo şirketi', 2),
('الشحن الدولي', 'International Shipping', 'Uluslararası Kargo', 'خدمة الشحن الدولي', 'International shipping service', 'Uluslararası kargo hizmeti', 3);

-- Default social media links
INSERT INTO social_media_links (platform, url, icon_class, sort_order) VALUES
('facebook', 'https://facebook.com/bekkar.dijital', 'fab fa-facebook-f', 1),
('instagram', 'https://instagram.com/bekkar.dijital', 'fab fa-instagram', 2),
('tiktok', 'https://tiktok.com/@bekkar.dijital', 'fab fa-tiktok', 3),
('youtube', 'https://youtube.com/@bekkar.dijital', 'fab fa-youtube', 4);

-- Default site settings
INSERT INTO site_settings (key, value_ar, value_en, value_tr, type) VALUES
('site_name', 'بكار ديجيتال', 'Bekkar Digital', 'Bekkar Dijital', 'text'),
('site_description', 'متجر المنتجات الرقمية الأول', 'Premium Digital Products Store', 'Premium Dijital Ürünler Mağazası', 'text'),
('whatsapp_number', '+905555555555', '+905555555555', '+905555555555', 'text'),
('email', 'info@bekkar.dijital', 'info@bekkar.dijital', 'info@bekkar.dijital', 'text'),
('address_ar', 'تركيا، اسطنبول', 'Istanbul, Turkey', 'İstanbul, Türkiye', 'text'),
('about_us_ar', 'نحن متجر متخصص في بيع المنتجات الرقمية عالية الجودة', 'We are a specialized store for high-quality digital products', 'Yüksek kaliteli dijital ürünler konusunda uzmanlaşmış bir mağazayız', 'text');
