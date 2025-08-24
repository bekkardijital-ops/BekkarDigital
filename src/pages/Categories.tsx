import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Monitor, Smartphone, Camera, Music, Code } from 'lucide-react';
import { supabase, Database } from '../lib/supabase';

type Category = Database['public']['Tables']['categories']['Row'];

const Categories: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const currentLang = i18n.language;

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('sort_order');

      if (data) setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLocalizedText = (item: any, field: string) => {
    return item[`${field}_${currentLang}`] || item[`${field}_en`] || item[`${field}_ar`];
  };

  const getCategoryIcon = (categoryName: string) => {
    const name = categoryName.toLowerCase();
    if (name.includes('book') || name.includes('كتاب') || name.includes('kitap')) {
      return <BookOpen className="w-12 h-12" />;
    } else if (name.includes('software') || name.includes('برامج') || name.includes('yazılım')) {
      return <Monitor className="w-12 h-12" />;
    } else if (name.includes('mobile') || name.includes('تطبيقات') || name.includes('mobil')) {
      return <Smartphone className="w-12 h-12" />;
    } else if (name.includes('photo') || name.includes('صور') || name.includes('fotoğraf')) {
      return <Camera className="w-12 h-12" />;
    } else if (name.includes('music') || name.includes('موسيقى') || name.includes('müzik')) {
      return <Music className="w-12 h-12" />;
    } else {
      return <Code className="w-12 h-12" />;
    }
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
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{t('allCategories')}</h1>
          <p className="text-xl text-gray-600">Explore our diverse range of digital products</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <Link to={`/category/${category.id}`} className="block">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                  {category.image_url ? (
                    <img 
                      src={category.image_url} 
                      alt={getLocalizedText(category, 'name')} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    getCategoryIcon(getLocalizedText(category, 'name'))
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {getLocalizedText(category, 'name')}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {getLocalizedText(category, 'description') || 'Discover amazing digital products in this category'}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {categories.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-600 mb-4">No categories available</h2>
            <p className="text-gray-500">Categories will appear here once they are added.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
