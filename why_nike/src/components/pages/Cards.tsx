import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Grid, List } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const Cards: React.FC = () => {
  const { t } = useLanguage();
  const { sneakers } = useSelector((state: RootState) => state.sneakers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const categories = ['all', 'Basketball', 'Running', 'Lifestyle', 'Training', 'Soccer', 'Skateboarding'];

  const filteredAndSortedSneakers = sneakers
    .filter(sneaker => {
      const matchesSearch = sneaker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           sneaker.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || sneaker.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('cards')} Collection
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Discover our complete collection of {sneakers.length} premium Nike sneakers
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search sneakers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            {/* View Mode */}
            <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-orange-600 text-white' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-orange-600 text-white' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredAndSortedSneakers.length} of {sneakers.length} sneakers
          </p>
        </div>

        {/* Products Grid/List */}
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
          : 'space-y-4'
        }>
          {filteredAndSortedSneakers.map((sneaker) => (
            <Card
              key={sneaker.id}
              hover={true}
              className={`overflow-hidden ${viewMode === 'list' ? 'flex' : ''}`}
              onMouseEnter={() => setHoveredCard(sneaker.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'}`}>
                <img
                  src={sneaker.image}
                  alt={sneaker.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {hoveredCard === sneaker.id && viewMode === 'grid' && (
                  <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 transition-opacity duration-300">
                    <div className="text-white text-center">
                      <p className="text-sm mb-2">{sneaker.description}</p>
                      <div className="space-y-1 text-xs">
                        <p><span className="font-medium">Sizes:</span> {sneaker.sizes.slice(0, 3).join(', ')}...</p>
                        <p><span className="font-medium">Colors:</span> {sneaker.colors.slice(0, 2).join(', ')}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  <span className="bg-orange-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                    {sneaker.category}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {sneaker.name}
                </h3>
                
                {viewMode === 'list' && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                    {sneaker.description}
                  </p>
                )}

                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-orange-600">
                    ${sneaker.price}
                  </span>
                  {viewMode === 'list' && (
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {sneaker.sizes.length} sizes • {sneaker.colors.length} colors
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Link to={`/product/${sneaker.id}`} className="flex-1">
                    <Button className="w-full text-sm">
                      {t('viewDetails')}
                    </Button>
                  </Link>
                  <Link to={`/contact?product=${sneaker.id}`}>
                    <Button variant="outline" size="sm">
                      {t('buyNow')}
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredAndSortedSneakers.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 dark:text-gray-500 mb-4">
              <Search className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-xl font-medium mb-2">No sneakers found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};