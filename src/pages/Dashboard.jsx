import React from 'react';
import { TrendingUp, TrendingDown, ShoppingCart, Users, Package, IndianRupee } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { 
      title: 'Total Revenue', 
      value: '₹2,45,680', 
      change: '+12.5%', 
      trend: 'up',
      icon: IndianRupee,
      color: 'text-green-600'
    },
    { 
      title: 'Orders Today', 
      value: '156', 
      change: '+8.2%', 
      trend: 'up',
      icon: ShoppingCart,
      color: 'text-blue-600'
    },
    { 
      title: 'Active Customers', 
      value: '2,847', 
      change: '+15.3%', 
      trend: 'up',
      icon: Users,
      color: 'text-purple-600'
    },
    { 
      title: 'Low Stock Items', 
      value: '23', 
      change: '-5.1%', 
      trend: 'down',
      icon: Package,
      color: 'text-orange-600'
    },
  ];

  const recentOrders = [
    { id: '#12547', customer: 'Rajesh Kumar', amount: '₹1,250', status: 'Processing', time: '2 mins ago' },
    { id: '#12546', customer: 'Priya Sharma', amount: '₹890', status: 'Shipped', time: '5 mins ago' },
    { id: '#12545', customer: 'Amit Singh', amount: '₹2,100', status: 'Delivered', time: '10 mins ago' },
    { id: '#12544', customer: 'Neha Patel', amount: '₹650', status: 'Pending', time: '15 mins ago' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing': return 'bg-blue-100 text-blue-800';
      case 'Shipped': return 'bg-yellow-100 text-yellow-800';
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your store today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div className="flex items-center mt-4">
              {stat.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span className={`text-sm ml-1 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 ml-2">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentOrders.map((order, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <p className="font-medium text-gray-900">{order.id}</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{order.customer}</p>
                    <p className="text-xs text-gray-500">{order.time}</p>
                  </div>
                  <p className="font-semibold text-gray-900">{order.amount}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors text-left">
                <Package className="w-6 h-6 text-[#262B50] mb-2" />
                <p className="font-medium text-gray-900">Add Product</p>
                <p className="text-sm text-gray-600">Create new product listing</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors text-left">
                <Users className="w-6 h-6 text-[#262B50] mb-2" />
                <p className="font-medium text-gray-900">View Customers</p>
                <p className="text-sm text-gray-600">Manage customer data</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors text-left">
                <ShoppingCart className="w-6 h-6 text-[#262B50] mb-2" />
                <p className="font-medium text-gray-900">Process Orders</p>
                <p className="text-sm text-gray-600">Handle pending orders</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors text-left">
                <TrendingUp className="w-6 h-6 text-[#262B50] mb-2" />
                <p className="font-medium text-gray-900">View Analytics</p>
                <p className="text-sm text-gray-600">Check performance metrics</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
