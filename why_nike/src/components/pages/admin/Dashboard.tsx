import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../store';
import { logout } from '../../../store/authSlice';
import { updateOrderStatus } from '../../../store/orderSlice';
import { addSneaker } from '../../../store/sneakerSlice';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useApi } from '../../../hooks/useApi';
import { LogOut, Package, ShoppingBag, Users, TrendingUp, Edit, Trash2 } from 'lucide-react';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { Modal } from '../../ui/Modal';
import { Sneaker, Order } from '../../../types';

export const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const { orders } = useSelector((state: RootState) => state.orders);
  const { sneakers } = useSelector((state: RootState) => state.sneakers);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products'>('overview');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const { addSneakerToDatabase, loading } = useApi();

  const [newSneaker, setNewSneaker] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    image: '',
    sizes: '',
    colors: '',
    features: ''
  });

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleStatusChange = (orderId: string, status: Order['status']) => {
    dispatch(updateOrderStatus({ id: orderId, status }));
  };

  const handleAddSneaker = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const sneakerData: Omit<Sneaker, 'id'> = {
        name: newSneaker.name,
        price: parseFloat(newSneaker.price),
        category: newSneaker.category,
        description: newSneaker.description,
        image: newSneaker.image || 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
        sizes: newSneaker.sizes.split(',').map(s => parseFloat(s.trim())),
        colors: newSneaker.colors.split(',').map(c => c.trim()),
        features: newSneaker.features.split(',').map(f => f.trim())
      };

      const addedSneaker = await addSneakerToDatabase(sneakerData);
      dispatch(addSneaker(addedSneaker));
      
      setNewSneaker({
        name: '',
        price: '',
        category: '',
        description: '',
        image: '',
        sizes: '',
        colors: '',
        features: ''
      });
      setShowAddProduct(false);
    } catch (error) {
      console.error('Failed to add sneaker:', error);
      alert('Failed to add sneaker. Please try again.');
    }
  };

  const stats = {
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    totalProducts: sneakers.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Nike Admin Dashboard
              </h1>
            </div>
            <Button variant="outline" onClick={handleLogout} icon={LogOut}>
              {t('logout')}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'overview'
                  ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'orders'
                  ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              {t('orders')} ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'products'
                  ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              Products ({sneakers.length})
            </button>
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <ShoppingBag className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalOrders}</p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">${stats.totalRevenue.toFixed(2)}</p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Package className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Products</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalProducts}</p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Pending Orders</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pendingOrders}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">Order ID</th>
                      <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">Customer</th>
                      <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">Product</th>
                      <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">Total</th>
                      <th className="text-left py-2 text-sm font-medium text-gray-600 dark:text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-3 text-sm text-gray-900 dark:text-white">#{order.id.slice(-6)}</td>
                        <td className="py-3 text-sm text-gray-900 dark:text-white">{order.customerName}</td>
                        <td className="py-3 text-sm text-gray-900 dark:text-white">{order.sneaker.name}</td>
                        <td className="py-3 text-sm text-gray-900 dark:text-white">${order.total}</td>
                        <td className="py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                            order.status === 'confirmed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                            order.status === 'shipped' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                            'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">All Orders</h2>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
                        <p className="font-medium text-gray-900 dark:text-white">#{order.id.slice(-8)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Customer</p>
                        <p className="font-medium text-gray-900 dark:text-white">{order.customerName}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{order.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Product</p>
                        <p className="font-medium text-gray-900 dark:text-white">{order.sneaker.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Size: {order.size} • Color: {order.color} • Qty: {order.quantity}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                        <p className="font-bold text-orange-600 text-lg">${order.total}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Status:</span>
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                          className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(order.date).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Address:</p>
                      <p className="text-sm text-gray-900 dark:text-white">{order.address}</p>
                    </div>
                  </div>
                ))}
                
                {orders.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">No orders yet</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Products</h2>
              <Button onClick={() => setShowAddProduct(true)}>
                {t('addSneaker')}
              </Button>
            </div>
            
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sneakers.map((sneaker) => (
                  <div key={sneaker.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <img 
                      src={sneaker.image} 
                      alt={sneaker.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">{sneaker.name}</h3>
                    <p className="text-orange-600 font-bold text-lg mb-2">${sneaker.price}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{sneaker.category}</p>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" icon={Edit}>
                        Edit
                      </Button>
                      <Button size="sm" variant="danger" icon={Trash2}>
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      <Modal
        isOpen={showAddProduct}
        onClose={() => setShowAddProduct(false)}
        title={t('addSneaker')}
        size="lg"
      >
        <form onSubmit={handleAddSneaker} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={newSneaker.name}
                onChange={(e) => setNewSneaker({ ...newSneaker, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Price *
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={newSneaker.price}
                onChange={(e) => setNewSneaker({ ...newSneaker, price: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category *
            </label>
            <select
              required
              value={newSneaker.category}
              onChange={(e) => setNewSneaker({ ...newSneaker, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select Category</option>
              <option value="Basketball">Basketball</option>
              <option value="Running">Running</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Training">Training</option>
              <option value="Soccer">Soccer</option>
              <option value="Skateboarding">Skateboarding</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              required
              rows={3}
              value={newSneaker.description}
              onChange={(e) => setNewSneaker({ ...newSneaker, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Image URL
            </label>
            <input
              type="url"
              value={newSneaker.image}
              onChange={(e) => setNewSneaker({ ...newSneaker, image: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Leave empty for default image"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sizes * (comma separated)
              </label>
              <input
                type="text"
                required
                value={newSneaker.sizes}
                onChange={(e) => setNewSneaker({ ...newSneaker, sizes: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="7, 7.5, 8, 8.5, 9"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Colors * (comma separated)
              </label>
              <input
                type="text"
                required
                value={newSneaker.colors}
                onChange={(e) => setNewSneaker({ ...newSneaker, colors: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Black, White, Red"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Features * (comma separated)
            </label>
            <input
              type="text"
              required
              value={newSneaker.features}
              onChange={(e) => setNewSneaker({ ...newSneaker, features: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Air cushioning, Lightweight, Durable"
            />
          </div>

          <div className="flex space-x-4">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? 'Adding...' : 'Add Product'}
            </Button>
            <Button type="button" variant="outline" onClick={() => setShowAddProduct(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};