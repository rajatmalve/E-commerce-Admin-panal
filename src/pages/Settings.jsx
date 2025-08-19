import React from 'react';
import { Settings as SettingsIcon, Shield, Users, FileText, Truck, CreditCard, Bell } from 'lucide-react';

const Settings = () => {
  const settingSections = [
    {
      icon: Shield,
      title: 'Role-Based Access',
      description: 'Manage admin, warehouse, and customer support roles',
      items: ['Admin Permissions', 'Warehouse Access', 'Support Team', 'Audit Logs']
    },
    {
      icon: FileText,
      title: 'Tax Compliance',
      description: 'GST settings, HSN/SAC codes, and tax reports',
      items: ['GST Configuration', 'HSN Code Management', 'Tax Reports', 'Compliance Checks']
    },
    {
      icon: Truck,
      title: 'Shipping Settings',
      description: 'Configure courier partners and shipping rules',
      items: ['Shiprocket Integration', 'Delhivery Setup', 'BlueDart Config', 'Shipping Charges']
    },
    {
      icon: CreditCard,
      title: 'Payment Gateway',
      description: 'Payment gateway settings and reconciliation',
      items: ['Gateway Configuration', 'COD Settings', 'Refund Processing', 'Reconciliation']
    },
  ];

  const quickSettings = [
    { label: 'Free Shipping Above', value: '₹999', type: 'input' },
    { label: 'COD Fee', value: '₹25', type: 'input' },
    { label: 'Low Stock Alert', value: '10 units', type: 'input' },
    { label: 'Auto-approve Returns', value: 'Enabled', type: 'toggle' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings & Configuration</h1>
        <p className="text-gray-600 mt-2">Manage system settings, permissions, and integrations</p>
      </div>

      {/* Quick Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Quick Settings</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickSettings.map((setting, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{setting.label}</p>
                </div>
                <div className="flex items-center gap-2">
                  {setting.type === 'input' ? (
                    <input
                      type="text"
                      value={setting.value}
                      className="px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#262B50] focus:border-transparent"
                      readOnly
                    />
                  ) : (
                    <button className="px-3 py-1 bg-[#262B50] text-white text-sm rounded hover:bg-[#1a1f3a] transition-colors">
                      {setting.value}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {settingSections.map((section, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#262B50] bg-opacity-10 rounded-lg">
                  <section.icon className="w-6 h-6 text-[#262B50]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                  <p className="text-sm text-gray-600">{section.description}</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {section.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <span className="text-gray-900">{item}</span>
                    <button className="text-[#262B50] text-sm font-medium hover:underline">
                      Configure
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* System Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">System Information</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <SettingsIcon className="w-6 h-6 text-green-600" />
              </div>
              <p className="font-medium text-gray-900">System Status</p>
              <p className="text-sm text-green-600">All Systems Operational</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Bell className="w-6 h-6 text-blue-600" />
              </div>
              <p className="font-medium text-gray-900">Last Backup</p>
              <p className="text-sm text-gray-600">2 hours ago</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <p className="font-medium text-gray-900">Active Users</p>
              <p className="text-sm text-gray-600">8 users online</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
