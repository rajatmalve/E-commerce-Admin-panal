import React from 'react';
import { Megaphone, Tag, Gift, Calendar, TrendingUp, Users, Star } from 'lucide-react';

const Marketing = () => {
  const campaigns = [
    {
      id: 1,
      name: 'Diwali Special Sale',
      type: 'Discount',
      discount: '25% OFF',
      status: 'Active',
      startDate: '2024-01-10',
      endDate: '2024-01-25',
      orders: 234,
      revenue: 125000
    },
    {
      id: 2,
      name: 'Free Shipping Weekend',
      type: 'Shipping',
      discount: 'Free Shipping',
      status: 'Scheduled',
      startDate: '2024-01-20',
      endDate: '2024-01-22',
      orders: 0,
      revenue: 0
    },
    {
      id: 3,
      name: 'New Customer Welcome',
      type: 'Welcome',
      discount: '15% OFF',
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      orders: 89,
      revenue: 45600
    },
  ];

  const recommendations = [
    {
      title: 'Frequently Bought Together',
      products: ['T-Shirt + Jeans', 'Headphones + Case', 'Face Cream + Cleanser'],
      conversion: '23%'
    },
    {
      title: 'You May Also Like',
      products: ['Similar Categories', 'Brand Preferences', 'Price Range'],
      conversion: '18%'
    },
    {
      title: 'Recently Viewed',
      products: ['User History', 'Session Based', 'Cross-Device'],
      conversion: '15%'
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      case 'Ended': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Marketing & Promotions</h1>
        <p className="text-gray-600 mt-2">Create campaigns, manage promotions, and setup product recommendations</p>
      </div>

      {/* Marketing Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Megaphone className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">12</p>
              <p className="text-sm text-gray-600">Active Campaigns</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">18.5%</p>
              <p className="text-sm text-gray-600">Conversion Rate</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">2.3K</p>
              <p className="text-sm text-gray-600">Campaign Reach</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Gift className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">₹2.8L</p>
              <p className="text-sm text-gray-600">Campaign Revenue</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Campaigns */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Active Campaigns</h3>
            <button className="bg-[#262B50] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#1a1f3a] transition-colors">
              Create Campaign
            </button>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Tag className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{campaign.discount}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Duration</p>
                      <p className="font-medium">{campaign.startDate} to {campaign.endDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Performance</p>
                      <p className="font-medium">{campaign.orders} orders • ₹{campaign.revenue.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations Setup */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Product Recommendations</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">{rec.title}</h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium text-gray-900">{rec.conversion}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {rec.products.map((product, idx) => (
                      <p key={idx} className="text-sm text-gray-600">• {product}</p>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="text-[#262B50] text-sm font-medium hover:underline">
                      Configure
                    </button>
                    <button className="text-gray-600 text-sm font-medium hover:underline">
                      View Analytics
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content Management */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Content Management</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors cursor-pointer">
              <Calendar className="w-8 h-8 text-[#262B50] mx-auto mb-3" />
              <h4 className="font-medium text-gray-900 mb-2">Homepage Banners</h4>
              <p className="text-sm text-gray-600">Manage featured promotions and seasonal banners</p>
            </div>
            <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors cursor-pointer">
              <Megaphone className="w-8 h-8 text-[#262B50] mx-auto mb-3" />
              <h4 className="font-medium text-gray-900 mb-2">Landing Pages</h4>
              <p className="text-sm text-gray-600">Create campaign-specific landing pages</p>
            </div>
            <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#262B50] hover:bg-[#262B50] hover:bg-opacity-5 transition-colors cursor-pointer">
              <Users className="w-8 h-8 text-[#262B50] mx-auto mb-3" />
              <h4 className="font-medium text-gray-900 mb-2">Blog Content</h4>
              <p className="text-sm text-gray-600">Manage blog posts and content marketing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketing;
