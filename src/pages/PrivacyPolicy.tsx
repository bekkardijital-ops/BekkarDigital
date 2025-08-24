import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Users, FileText, Globe } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  const { t } = useTranslation();

  const sections = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Information We Collect',
      content: `We collect information you provide directly to us, such as when you create an account, 
      make a purchase, subscribe to our newsletter, or contact us for support. This may include your name, 
      email address, phone number, payment information, and any other information you choose to provide.`
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'How We Use Your Information',
      content: `We use the information we collect to provide, maintain, and improve our services, process 
      transactions, send you technical notices and support messages, respond to your comments and questions, 
      and communicate with you about products, services, and events.`
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Information Sharing',
      content: `We do not sell, trade, or otherwise transfer your personal information to outside parties 
      except as described in this policy. We may share your information with trusted third parties who 
      assist us in operating our website, conducting our business, or serving you.`
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Data Security',
      content: `We implement appropriate security measures to protect your personal information against 
      unauthorized access, alteration, disclosure, or destruction. We use SSL encryption for all sensitive 
      data transmission and maintain secure servers protected by firewalls.`
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'International Transfers',
      content: `Your information may be transferred to and processed in countries other than your own. 
      We ensure that such transfers are conducted in accordance with applicable data protection laws and 
      that appropriate safeguards are in place.`
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Your Rights',
      content: `You have the right to access, update, or delete your personal information. You may also 
      object to certain processing of your data or request that we restrict processing in certain 
      circumstances. Contact us to exercise these rights.`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            {t('privacyPolicy')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100"
          >
            Your privacy is important to us. Learn how we protect your data.
          </motion.p>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-600">
            <p><strong>Last Updated:</strong> January 2025</p>
            <p className="mt-2 text-sm">
              This privacy policy explains how bekkar.dijital collects, uses, and protects your information.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Introduction</h2>
              <p className="text-gray-600 leading-relaxed">
                At bekkar.dijital, we are committed to protecting your privacy and ensuring the security 
                of your personal information. This Privacy Policy explains how we collect, use, disclose, 
                and safeguard your information when you visit our website or use our services.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                By using our services, you consent to the data practices described in this policy. 
                We encourage you to read this privacy policy carefully and contact us if you have any questions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                    {section.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{section.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cookies Policy */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Cookies and Tracking Technologies</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We use cookies and similar tracking technologies to enhance your browsing experience, 
                analyze site traffic, and understand where our audience is coming from. You can control 
                cookies through your browser settings, but please note that disabling cookies may affect 
                the functionality of our website.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-800 mb-2">Essential Cookies</h4>
                  <p className="text-sm text-gray-600">Required for the website to function properly</p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-gray-800 mb-2">Analytics Cookies</h4>
                  <p className="text-sm text-gray-600">Help us understand how visitors use our site</p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-gray-800 mb-2">Marketing Cookies</h4>
                  <p className="text-sm text-gray-600">Used to deliver relevant advertisements</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-4">Questions About This Policy?</h2>
            <p className="text-blue-100 mb-6">
              If you have any questions or concerns about this privacy policy, please don't hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Contact Us
              </a>
              <a
                href="mailto:privacy@bekkar.dijital"
                className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Email Privacy Team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
