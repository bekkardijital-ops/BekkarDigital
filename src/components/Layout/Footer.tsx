import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Facebook, Instagram, Youtube } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon_class?: string;
}

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [whatsappNumber, setWhatsappNumber] = useState('');

  useEffect(() => {
    fetchSocialLinks();
    fetchWhatsappNumber();
  }, []);

  const fetchSocialLinks = async () => {
    const { data } = await supabase
      .from('social_media_links')
      .select('*')
      .eq('is_active', true)
      .order('sort_order');
    
    if (data) setSocialLinks(data);
  };

  const fetchWhatsappNumber = async () => {
    const { data } = await supabase
      .from('site_settings')
      .select('value_ar')
      .eq('key', 'whatsapp_number')
      .single();
    
    if (data) setWhatsappNumber(data.value_ar || '');
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook':
        return <Facebook className="w-5 h-5" />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      case 'youtube':
        return <Youtube className="w-5 h-5" />;
      case 'tiktok':
        return <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">T</div>;
      default:
        return <div className="w-5 h-5 bg-gray-500 rounded-full" />;
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <span className="text-xl font-bold">bekkar.dijital</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {t('subtitle')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">{t('home')}</Link></li>
              <li><Link to="/categories" className="text-gray-300 hover:text-white transition-colors">{t('categories')}</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">{t('about')}</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">{t('contact')}</Link></li>
              <li><Link to="/privacy-policy" className="text-gray-300 hover:text-white transition-colors">{t('privacyPolicy')}</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('contact')}</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">{t('contact')}</Link></li>
              <li><Link to="/reviews" className="text-gray-300 hover:text-white transition-colors">{t('customerReviews')}</Link></li>
              <li><Link to="/admin" className="text-gray-300 hover:text-white transition-colors">{t('admin')}</Link></li>
            </ul>
          </div>

          {/* Social Media & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('followUs')}</h3>
            <div className="flex space-x-3 mb-4">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  {getSocialIcon(link.platform)}
                </a>
              ))}
            </div>
            
            {/* WhatsApp Button */}
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 bekkar.dijital. All rights reserved.</p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      {whatsappNumber && (
        <a
          href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-colors z-40"
        >
          <MessageCircle className="w-8 h-8 text-white" />
        </a>
      )}
    </footer>
  );
};

export default Footer;
