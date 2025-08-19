import React from 'react';
import { BarChart3, TrendingUp, Eye, ShoppingCart, Users, Package } from 'lucide-react';

const Analytics = () => {
  const salesData = [
    { period: 'Jan', sales: 45000, orders: 234 },
    { period: 'Feb', sales: 52000, orders: 278 },
    { period: 'Mar', sales: 48000, orders: 245 },
    { period: 'Apr', sales: 61000, orders: 312 },
    { period: 'May', sales: 55000, orders: 289 },
    { period: 'Jun', sales: 67000, orders: 356 },
  ];

  const topProducts = [
    { name: 'Premium Cotton T-Shirt', sold: 234, revenue: 140400 },
    { name: 'Wireless Headphones', sold: 156, revenue: 311844 },
    { name: 'Organic Face Cream', sold: 189, revenue: 188811 },
    { name: 'Smart Watch Series 5', sold: 78, revenue: 1013922 },
  ];

  const customerInsights = [
    { metric: 'Repeat Customers', value: '68%', change: '+5.2%' },
    { metric: 'Average Order Value', value: '₹1,245', change: '+12.8%' },
    { metric: 'Customer Lifetime Value', value: '₹8,950', change: '+18.3%' },
    { metric: 'Cart Abandonment', value: '23.5%', change: '-8.1%' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
        <p className="text-gray-600 mt-2">Comprehensive insights into sales, customers, and business performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">₹3.2L</p>
              <p className="text-sm text-gray-600">This Month Revenue</p>
              <p className="text-xs text-green-600 mt-1">+15.3% vs last month</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1,847</p>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-xs text-blue-600 mt-1">+8.7% vs last month</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">24.5K</p>
              <p className="text-sm text-gray-600">Website Visitors</p>
              <p className="text-xs text-purple-600 mt-1">+22.1% vs last month</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">7.8%</p>
              <p className="text-sm text-gray-600">Conversion Rate</p>
              <p className="text-xs text-orange-600 mt-1">+1.2% vs last month</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Sales Performance</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {salesData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-8 bg-[#262B50] rounded" style={{
                      height: `${(item.sales / 70000) * 40}px`,
                      minHeight: '8px'
                    }}></div>
                    <div>
                      <p className="font-medium text-gray-900">{item.period}</p>
                      <p className="text-sm text-gray-600">{item.orders} orders</p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-900">₹{item.sales.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Products</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-600">{product.sold} units sold</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">₹{product.revenue.toLocaleString()}</p>
                    <div className="w-16 h-2 bg-gray-200 rounded-full mt-1">
                      <div 
                        className="h-2 bg-[#262B50] rounded-full"
                        style={{ width: `${(product.sold / 300) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Customer Insights</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {customerInsights.map((insight, index) => (
              <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">{insight.metric}</p>
                <p className="text-2xl font-bold text-gray-900 mb-1">{insight.value}</p>
                <p className={`text-sm ${insight.change.startsWith('+') ? 'text-green-600' : insight.change.startsWith('-') ? 'text-red-600' : 'text-gray-600'}`}>
                  {insight.change}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Downloads */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Download Reports</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors text-left">
              <BarChart3 className="w-6 h-6 text-[#262B50] mb-2" />
              <p className="font-medium text-gray-900">Sales Report</p>
              <p className="text-sm text-gray-600">Daily, weekly, monthly sales data</p>
            </button>
            <button className="p-4 border border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors text-left">
              <Users className="w-6 h-6 text-[#262B50] mb-2" />
              <p className="font-medium text-gray-900">Customer Report</p>
              <p className="text-sm text-gray-600">Customer behavior and segments</p>
            </button>
            <button className="p-4 border border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors text-left">
              <Package className="w-6 h-6 text-[#262B50] mb-2" />
              <p className="font-medium text-gray-900">Inventory Report</p>
              <p className="text-sm text-gray-600">Stock levels and movement</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
