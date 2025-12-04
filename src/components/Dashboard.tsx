import { motion } from 'motion/react';
import { X, Package, ShoppingBag, Heart, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

interface DashboardProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
}

export function Dashboard({ isOpen, onClose, userEmail }: DashboardProps) {
  if (!isOpen) return null;

  const stats = [
    { icon: Package, label: 'Total Orders', value: '12', color: 'bg-blue-50 text-blue-600' },
    { icon: ShoppingBag, label: 'Active Orders', value: '3', color: 'bg-green-50 text-green-600' },
    { icon: Heart, label: 'Wishlist Items', value: '8', color: 'bg-red-50 text-red-600' },
    { icon: TrendingUp, label: 'Total Spent', value: '$1,234', color: 'bg-purple-50 text-purple-600' },
  ];

  const recentOrders = [
    { id: '#10234', date: 'Dec 2, 2024', status: 'Delivered', total: '$89.00', items: 3 },
    { id: '#10233', date: 'Nov 28, 2024', status: 'In Transit', total: '$156.00', items: 2 },
    { id: '#10232', date: 'Nov 25, 2024', status: 'Processing', total: '$45.00', items: 1 },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="min-h-screen py-8"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-neutral-800 text-white px-8 py-6 flex items-center justify-between">
              <div>
                <h2 className="text-white mb-1">Dashboard</h2>
                <p className="text-neutral-300 text-sm">Welcome back, {userEmail}</p>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-neutral-300 transition-colors"
              >
                <X className="size-6" />
              </button>
            </div>

            <div className="p-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-neutral-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`size-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                        <stat.icon className="size-6" />
                      </div>
                    </div>
                    <p className="text-sm text-neutral-600 mb-1">{stat.label}</p>
                    <p className="text-neutral-800">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Recent Orders */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-neutral-800">Recent Orders</h3>
                  <Button variant="ghost" className="text-sm">
                    View All
                  </Button>
                </div>

                <div className="border border-neutral-200 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-neutral-50 border-b border-neutral-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs text-neutral-600">Order ID</th>
                        <th className="px-6 py-3 text-left text-xs text-neutral-600">Date</th>
                        <th className="px-6 py-3 text-left text-xs text-neutral-600">Status</th>
                        <th className="px-6 py-3 text-left text-xs text-neutral-600">Items</th>
                        <th className="px-6 py-3 text-left text-xs text-neutral-600">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order, index) => (
                        <motion.tr
                          key={order.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className="border-b border-neutral-200 last:border-0 hover:bg-neutral-50 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-neutral-800">{order.id}</td>
                          <td className="px-6 py-4 text-sm text-neutral-600">{order.date}</td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                                order.status === 'Delivered'
                                  ? 'bg-green-100 text-green-800'
                                  : order.status === 'In Transit'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-neutral-600">{order.items}</td>
                          <td className="px-6 py-4 text-sm text-neutral-800">{order.total}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                <button className="p-4 border border-neutral-200 rounded-lg hover:border-neutral-800 hover:bg-neutral-50 transition-all text-left">
                  <h4 className="text-neutral-800 text-sm mb-1">Track Order</h4>
                  <p className="text-xs text-neutral-600">Check your order status</p>
                </button>
                <button className="p-4 border border-neutral-200 rounded-lg hover:border-neutral-800 hover:bg-neutral-50 transition-all text-left">
                  <h4 className="text-neutral-800 text-sm mb-1">Manage Account</h4>
                  <p className="text-xs text-neutral-600">Update your profile</p>
                </button>
                <button className="p-4 border border-neutral-200 rounded-lg hover:border-neutral-800 hover:bg-neutral-50 transition-all text-left">
                  <h4 className="text-neutral-800 text-sm mb-1">Wishlist</h4>
                  <p className="text-xs text-neutral-600">View saved items</p>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
