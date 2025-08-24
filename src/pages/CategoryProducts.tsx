import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, ArrowLeft, Filter } from 'lucide-react';
import { supabase, Database } from '../lib/supabase';
import { useCart } from '../contexts/CartContext';
import toast from 'react-hot-toast';

type Product = Database['public']['Tables']['products']['Row'];
type Category = Database['public']['Tables']['categories']['Row'];

const CategoryProducts: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('name');

  const currentLang = i18n.language;

  useEffect(() => {
    if (categoryId) {
      fetchCategoryAndProducts();
    }
  }, [categoryId, sortBy]);

  const fetchCategoryAndProducts = async () => {
    try {
      // Fetch category info
      const { data: categoryData } = await supabase
        .from('categories')
        .select('*')
        .eq('id', categoryId)
        .single();

      // Fetch products in this category
      let query = supabase
        .from('products')
        .select('*')
        .eq('category_id', categoryId)
        .eq('is_active', true);

      // Apply sorting
      if (sortBy === 'price_low') {
        query = query.order('price', { ascending: true });
      } else if (sortBy === 'price_high') {
        query = query.order('price', { ascending: false });
      } else if (sortBy === 'newest') {
        query = query.order('created_at', { ascending: false });
      } else {
        query = query.order(`name_${currentLang}`, { ascending: true });
      }

      const { data: productsData } = await query;

      if (categoryData) setCategory(categoryData);
      if (productsData) setProducts(productsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLocalizedText = (item: any, field: string) => {
    return item[`${field}_${currentLang}`] || item[`${field}_en`] || item[`${field}_ar`];
  };

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: getLocalizedText(product, 'name'),
      price: product.discount_price || product.price,
      image_url: product.image_url
    });
    toast.success(t('addedToCart'));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 mb-8">
          <Link to="/categories" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
            <ArrowLeft className="w-4 h-4" />
            <span>{t('categories')}</span>
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">{category ? getLocalizedText(category, 'name') : 'Category'}</span>
        </div>

        {/* Category Header */}
        {category && (
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              {getLocalizedText(category, 'name')}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {getLocalizedText(category, 'description')}
            </p>
          </div>
        )}

        {/* Filters and Sort */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <span className="text-gray-600">{products.length} {t('products')}</span>
          </div>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="name">Sort by Name</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <Link to={`/product/${product.id}`}>
                  <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    {product.image_url ? (
                      <img 
                        src={product.image_url} 
                        alt={getLocalizedText(product, 'name')} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ShoppingCart className="w-16 h-16 text-gray-400" />
                    )}
                  </div>
                </Link>
                
                <div className="p-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-bold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
                      {getLocalizedText(product, 'name')}
                    </h3>
                  </Link>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {getLocalizedText(product, 'short_description')}
                  </p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <div>
                      {product.discount_price ? (
                        <div className="flex items-center space-x-1">
                          <span className="text-lg font-bold text-green-600">${product.discount_price}</span>
                          <span className="text-xs text-gray-500 line-through">${product.price}</span>
                        </div>
                      ) : (
                        <span className="text-lg font-bold text-gray-800">${product.price}</span>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>{t('addToCart')}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-600 mb-4">No products found</h2>
            <p className="text-gray-500">This category doesn't have any products yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryProducts;
