import React, { useEffect, useMemo, useState } from 'react';
import { Users, UserPlus, Crown, Award, Search, Filter } from 'lucide-react';

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const customers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh@example.com',
      phone: '+91 98765 43210',
      orders: 15,
      totalSpent: 25670,
      loyaltyPoints: 1250,
      segment: 'VIP',
      lastOrder: '2024-01-15',
      joinDate: '2023-06-15'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya@example.com',
      phone: '+91 87654 32109',
      orders: 8,
      totalSpent: 12450,
      loyaltyPoints: 620,
      segment: 'Regular',
      lastOrder: '2024-01-14',
      joinDate: '2023-08-22'
    },
    {
      id: 3,
      name: 'Amit Singh',
      email: 'amit@example.com',
      phone: '+91 76543 21098',
      orders: 23,
      totalSpent: 45890,
      loyaltyPoints: 2295,
      segment: 'VIP',
      lastOrder: '2024-01-13',
      joinDate: '2023-03-10'
    },
    {
      id: 4,
      name: 'Neha Patel',
      email: 'neha@example.com',
      phone: '+91 65432 10987',
      orders: 3,
      totalSpent: 5670,
      loyaltyPoints: 285,
      segment: 'New',
      lastOrder: '2024-01-10',
      joinDate: '2023-12-01'
    },
  ];

  const getSegmentColor = (segment) => {
    switch (segment) {
      case 'VIP': return 'bg-purple-100 text-purple-800';
      case 'Regular': return 'bg-blue-100 text-blue-800';
      case 'New': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSegmentIcon = (segment) => {
    switch (segment) {
      case 'VIP': return Crown;
      case 'Regular': return Users;
      case 'New': return UserPlus;
      default: return Users;
    }
  };

  // Derived: search + segment filter
  const filteredCustomers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const seg = (selectedSegment || 'all').toLowerCase();
    return customers.filter((c) => {
      const matchesSearch = term
        ? `${c.name} ${c.email} ${c.phone} ${c.segment}`.toLowerCase().includes(term)
        : true;
      const matchesSegment = seg === 'all' ? true : c.segment.toLowerCase() === seg;
      return matchesSearch && matchesSegment;
    });
  }, [customers, searchTerm, selectedSegment]);

  // Reset page on filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedSegment]);

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCustomers = filteredCustomers.slice(startIndex, startIndex + itemsPerPage);

  const goToPage = (page) => {
    const clamped = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(clamped);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Customer Management</h1>
        <p className="text-gray-600 mt-2">Manage customer relationships, loyalty points, and segments</p>
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">2,847</p>
              <p className="text-sm text-gray-600">Total Customers</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Crown className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">156</p>
              <p className="text-sm text-gray-600">VIP Customers</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <UserPlus className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">234</p>
              <p className="text-sm text-gray-600">New This Month</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Award className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">₹18.5L</p>
              <p className="text-sm text-gray-600">Total Revenue</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search customers by name, email, phone..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#262B50] focus:border-transparent w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#262B50] focus:border-transparent"
            value={selectedSegment}
            onChange={(e) => setSelectedSegment(e.target.value)}
          >
            <option value="all">All Segments</option>
            <option value="VIP">VIP Customers</option>
            <option value="Regular">Regular Customers</option>
            <option value="New">New Customers</option>
          </select>
          <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50">
            <Filter className="w-5 h-5" />
            More Filters
          </button>
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredCustomers.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-lg font-semibold text-gray-900">No customers found</p>
            <p className="text-sm text-gray-600 mt-1">Try adjusting your search or segment filter.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Customer</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Contact</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Orders</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Total Spent</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Loyalty Points</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Segment</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Last Order</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedCustomers.map((customer) => {
                    const SegmentIcon = getSegmentIcon(customer.segment);
                    return (
                      <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#262B50] rounded-full flex items-center justify-center">
                              <span className="text-white font-medium">
                                {customer.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{customer.name}</p>
                              <p className="text-sm text-gray-500">Joined {customer.joinDate}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div>
                            <p className="text-gray-900">{customer.email}</p>
                            <p className="text-sm text-gray-500">{customer.phone}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-900 font-medium">{customer.orders}</td>
                        <td className="py-4 px-6 text-gray-900 font-semibold">₹{customer.totalSpent.toLocaleString()}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-yellow-600" />
                            <span className="text-gray-900">{customer.loyaltyPoints}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <SegmentIcon className="w-4 h-4" />
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSegmentColor(customer.segment)}`}>
                              {customer.segment}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-900">{customer.lastOrder}</td>
                        <td className="py-4 px-6">
                          <button className="text-[#262B50] hover:text-[#1a1f3a] font-medium">
                            View Profile
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-white">
              <p className="text-sm text-gray-600">
                Showing <span className="font-medium">{filteredCustomers.length === 0 ? 0 : startIndex + 1}</span>
                {' '}to <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredCustomers.length)}</span>
                {' '}of <span className="font-medium">{filteredCustomers.length}</span> customers
              </p>
              <div className="flex items-center gap-2">
                <button
                  className="px-3 py-1 border rounded-lg text-sm disabled:opacity-50"
                  disabled={currentPage === 1}
                  onClick={() => goToPage(currentPage - 1)}
                >
                  Prev
                </button>
                <div className="hidden sm:flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      className={`w-8 h-8 rounded-lg text-sm border ${currentPage === i + 1 ? 'bg-[#262B50] text-white border-[#262B50]' : 'bg-white text-gray-700'}`}
                      onClick={() => goToPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  className="px-3 py-1 border rounded-lg text-sm disabled:opacity-50"
                  disabled={currentPage === totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Customers;
