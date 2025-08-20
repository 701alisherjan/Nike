import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, Star, Check } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { sneakers } = useSelector((state: RootState) => state.sneakers);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  
  const sneaker = sneakers.find(s => s.id === id);

  useEffect(() => {
    if (sneaker && sneaker.colors.length > 0) {
      setSelectedColor(sneaker.colors[0]);
    }
  }, [sneaker]);

  if (!sneaker) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h2>
          <Button onClick={() => navigate('/cards')}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    navigate(`/contact?product=${sneaker.id}&size=${selectedSize}&color=${encodeURIComponent(selectedColor)}&quantity=${quantity}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src={sneaker.image}
                  alt={sneaker.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                    isFavorite 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/80 text-gray-600 hover:bg-white'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
              </div>
            </Card>

            {/* Additional Product Images */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((index) => (
                <div key={index} className="aspect-square">
                  <img
                    src={sneaker.image}
                    alt={`${sneaker.name} view ${index}`}
                    className="w-full h-full object-cover rounded-lg opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-orange-600 font-medium">{sneaker.category}</span>
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {sneaker.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-gray-600 dark:text-gray-400">(4.8) • 1,234 reviews</span>
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                {sneaker.description}
              </p>
            </div>

            {/* Price */}
            <div className="text-4xl font-bold text-orange-600">
              ${sneaker.price}
            </div>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Key Features</h3>
              <ul className="space-y-2">
                {sneaker.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Color: <span className="font-normal text-gray-600 dark:text-gray-400">{selectedColor}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {sneaker.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      selectedColor === color
                        ? 'border-orange-600 bg-orange-50 dark:bg-orange-900/20 text-orange-600'
                        : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                {t('selectSize')} {selectedSize && `(US ${selectedSize})`}
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {sneaker.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`aspect-square flex items-center justify-center rounded-lg border-2 transition-colors ${
                      selectedSize === size
                        ? 'border-orange-600 bg-orange-50 dark:bg-orange-900/20 text-orange-600'
                        : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">{t('quantity')}</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  -
                </button>
                <span className="text-xl font-medium text-gray-900 dark:text-white w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button
                onClick={handleBuyNow}
                size="lg"
                className="flex-1"
                disabled={!selectedSize}
              >
                {t('buyNow')} - ${(sneaker.price * quantity).toFixed(2)}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current text-red-500' : ''}`} />
              </Button>
            </div>

            {/* Shipping Info */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Free Shipping</span>
                <span className="text-gray-900 dark:text-white font-medium">Orders over $100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Express Delivery</span>
                <span className="text-gray-900 dark:text-white font-medium">2-3 Business Days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Return Policy</span>
                <span className="text-gray-900 dark:text-white font-medium">30 Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sneakers
              .filter(s => s.category === sneaker.category && s.id !== sneaker.id)
              .slice(0, 4)
              .map(relatedSneaker => (
                <Card key={relatedSneaker.id} hover className="overflow-hidden">
                  <Link to={`/product/${relatedSneaker.id}`}>
                    <div className="aspect-square">
                      <img
                        src={relatedSneaker.image}
                        alt={relatedSneaker.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {relatedSneaker.name}
                      </h3>
                      <div className="text-xl font-bold text-orange-600">
                        ${relatedSneaker.price}
                      </div>
                    </div>
                  </Link>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};