import React from 'react';
import { Award, Globe, Users, Zap } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../ui/Card';

export const About: React.FC = () => {
  const { t } = useLanguage();

  const achievements = [
    { icon: Award, title: 'Innovation Leader', description: '50+ years of groundbreaking athletic technology' },
    { icon: Globe, title: 'Global Presence', description: 'Available in 190+ countries worldwide' },
    { icon: Users, title: 'Community', description: '10M+ athletes trust our products' },
    { icon: Zap, title: 'Performance', description: 'Worn by professional athletes globally' }
  ];

  const timeline = [
    { year: '1964', event: 'Founded as Blue Ribbon Sports' },
    { year: '1971', event: 'Nike brand and Swoosh logo introduced' },
    { year: '1972', event: 'First Nike shoes manufactured' },
    { year: '1984', event: 'Air Jordan partnership begins' },
    { year: '1987', event: 'Air Max technology debuts' },
    { year: '2012', event: 'Flyknit technology launched' },
    { year: '2019', event: 'Nike React foam introduced' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('aboutTitle')}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 leading-relaxed">
              Just Do It - More than a slogan, it's a way of life
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Story
            </h2>
          </div>
          
          <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300">
            <p className="text-xl leading-relaxed mb-8">
              {t('aboutDescription')}
            </p>
            
            <p className="leading-relaxed mb-8">
              From humble beginnings in a University of Oregon track coach's waffle iron to becoming the world's leading athletic footwear and apparel company, Nike has always been about more than just shoes. We're about inspiring and enabling human potential.
            </p>
            
            <p className="leading-relaxed">
              Our mission is to bring inspiration and innovation to every athlete in the world. If you have a body, you are an athlete. We believe that everyone has the potential to achieve greatness, and our products are designed to help unlock that potential.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Makes Us Different
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Decades of innovation and commitment to athletic excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-orange-600 to-red-600 rounded-full flex items-center justify-center">
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {achievement.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {achievement.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Key milestones in Nike's history
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-orange-600"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-600 rounded-full border-4 border-white dark:border-gray-800"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="p-6">
                      <div className="text-2xl font-bold text-orange-600 mb-2">
                        {item.year}
                      </div>
                      <div className="text-gray-900 dark:text-white font-medium">
                        {item.event}
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our Values
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Innovation</h3>
              <p className="text-gray-300 leading-relaxed">
                We constantly push the boundaries of what's possible, creating products that help athletes perform at their best.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Inspiration</h3>
              <p className="text-gray-300 leading-relaxed">
                We inspire athletes around the world to chase their dreams and achieve greatness, no matter their starting point.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Sustainability</h3>
              <p className="text-gray-300 leading-relaxed">
                We're committed to creating a better future for sport and our planet through sustainable innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Discover the perfect Nike sneakers for your athletic journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/cards"
              className="inline-flex items-center justify-center px-8 py-3 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition-colors"
            >
              Shop Now
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-orange-600 text-orange-600 font-medium rounded-lg hover:bg-orange-600 hover:text-white transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};