import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, ShoppingBag, Heart, MapPin, Bell, LogOut, ChevronRight, Package, CreditCard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, customer, signOut, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'orders', label: 'My Orders', icon: ShoppingBag },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const recentOrders = [
    { id: 'ORD-001', date: '2024-01-15', status: 'Delivered', total: 29999 },
    { id: 'ORD-002', date: '2024-01-10', status: 'Processing', total: 15999 },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center">
                  <User className="w-8 h-8 text-gold-500" />
                </div>
                <div>
                  <h2 className="font-semibold">{customer?.full_name || 'Customer'}</h2>
                  <p className="text-gray-400 text-sm">{customer?.email}</p>
                </div>
              </div>

              <nav className="space-y-1">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-gold-500/10 text-gold-500'
                        : 'text-gray-400 hover:text-white hover:bg-brand-gray/50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                ))}
                <hr className="border-brand-gray my-2" />
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                  <h1 className="text-2xl font-serif mb-6">Welcome Back, {customer?.full_name?.split(' ')[0] || 'Customer'}!</h1>

                  <div className="grid sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-brand-darker p-4 rounded-lg">
                      <ShoppingBag className="w-6 h-6 text-gold-500 mb-2" />
                      <div className="text-2xl font-semibold">{customer?.total_orders || 0}</div>
                      <div className="text-gray-400 text-sm">Total Orders</div>
                    </div>
                    <div className="bg-brand-darker p-4 rounded-lg">
                      <CreditCard className="w-6 h-6 text-gold-500 mb-2" />
                      <div className="text-2xl font-semibold">PKR {(customer?.total_spent || 0).toLocaleString()}</div>
                      <div className="text-gray-400 text-sm">Total Spent</div>
                    </div>
                    <div className="bg-brand-darker p-4 rounded-lg">
                      <Heart className="w-6 h-6 text-gold-500 mb-2" />
                      <div className="text-2xl font-semibold">0</div>
                      <div className="text-gray-400 text-sm">Wishlist Items</div>
                    </div>
                  </div>
                </div>

                <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Recent Orders</h2>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-gold-500 text-sm flex items-center gap-1"
                    >
                      View All <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {recentOrders.length > 0 ? (
                    <div className="space-y-3">
                      {recentOrders.map(order => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4 bg-brand-darker rounded-lg"
                        >
                          <div className="flex items-center gap-4">
                            <Package className="w-10 h-10 text-gray-500" />
                            <div>
                              <div className="font-medium">{order.id}</div>
                              <div className="text-gray-400 text-sm">{order.date}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">PKR {order.total.toLocaleString()}</div>
                            <span className={`text-sm ${
                              order.status === 'Delivered' ? 'text-green-500' :
                              order.status === 'Processing' ? 'text-yellow-500' : 'text-gray-400'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-400 text-center py-8">No orders yet</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-6">My Orders</h2>
                <p className="text-gray-400 text-center py-12">Your order history will appear here.</p>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">My Addresses</h2>
                  <button className="btn-secondary text-sm">Add New</button>
                </div>
                <p className="text-gray-400 text-center py-12">No saved addresses.</p>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-6">My Wishlist</h2>
                <p className="text-gray-400 text-center py-12">Your wishlist is empty.</p>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-6">Notifications</h2>
                <p className="text-gray-400 text-center py-12">No notifications.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
