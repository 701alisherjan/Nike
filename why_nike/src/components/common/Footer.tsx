import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold">Nike Store</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              {t('aboutDescription')}
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition-colors">{t('home')}</a></li>
              <li><a href="/cards" className="hover:text-white transition-colors">{t('cards')}</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">{t('about')}</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">{t('contact')}</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Basketball</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Running</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lifestyle</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Training</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Nike Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};