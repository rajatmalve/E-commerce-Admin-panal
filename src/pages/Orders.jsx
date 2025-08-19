import React, { useEffect, useMemo, useState } from 'react';
import { Package, Truck, CheckCircle, Clock, Filter, Search } from 'lucide-react';

const Orders = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const orders = [
    {
      id: '#12547',
      customer: 'Rajesh Kumar',
      items: 3,
      amount: 1250,
      status: 'Processing',
      date: '2024-01-15',
      payment: 'Paid',
      address: 'Mumbai, Maharashtra'
    },
    {
      id: '#12546',
      customer: 'Priya Sharma',
      items: 1,
      amount: 890,
      status: 'Shipped',
      date: '2024-01-15',
      payment: 'Paid',
      address: 'Delhi, New Delhi'
    },
    {
      id: '#12545',
      customer: 'Amit Singh',
      items: 2,
      amount: 2100,
      status: 'Delivered',
      date: '2024-01-14',
      payment: 'COD',
      address: 'Bangalore, Karnataka'
    },
    {
      id: '#12544',
      customer: 'Neha Patel',
      items: 1,
      amount: 650,
      status: 'Pending',
      date: '2024-01-14',
      payment: 'Pending',
      address: 'Pune, Maharashtra'
    },
  ];

  const statusColors = {
    'Processing': 'bg-blue-100 text-blue-800',
    'Shipped': 'bg-yellow-100 text-yellow-800',
    'Delivered': 'bg-green-100 text-green-800',
    'Pending': 'bg-gray-100 text-gray-800',
    'Cancelled': 'bg-red-100 text-red-800'
  };

  const paymentColors = {
    'Paid': 'bg-green-100 text-green-800',
    'Pending': 'bg-yellow-100 text-yellow-800',
    'COD': 'bg-blue-100 text-blue-800',
    'Failed': 'bg-red-100 text-red-800'
  };

  const statusIcons = {
    'Processing': Package,
    'Shipped': Truck,
    'Delivered': CheckCircle,
    'Pending': Clock
  };

  // Derived: search + status filter
  const filteredOrders = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const status = (selectedStatus || 'all').toLowerCase();
    return orders.filter((o) => {
      const matchesSearch = term
        ? `${o.id} ${o.customer} ${o.address}`.toLowerCase().includes(term)
        : true;
      const matchesStatus = status === 'all' ? true : o.status.toLowerCase() === status;
      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, selectedStatus]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

  const goToPage = (page) => {
    const clamped = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(clamped);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
        <p className="text-gray-600 mt-2">Track and manage all customer orders from processing to delivery</p>
      </div>

      {/* Order Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">45</p>
              <p className="text-sm text-gray-600">Processing</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Truck className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">23</p>
              <p className="text-sm text-gray-600">Shipped</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">127</p>
              <p className="text-sm text-gray-600">Delivered</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gray-100 rounded-lg">
              <Clock className="w-6 h-6 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">12</p>
              <p className="text-sm text-gray-600">Pending</p>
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
              placeholder="Search orders by ID, customer name..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#262B50] focus:border-transparent w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#262B50] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
          <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50">
            <Filter className="w-5 h-5" />
            More Filters
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-lg font-semibold text-gray-900">No orders found</p>
            <p className="text-sm text-gray-600 mt-1">Try adjusting your search or status filter.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Order ID</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Customer</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Items</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Amount</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Payment</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Date</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedOrders.map((order) => {
                    const StatusIcon = statusIcons[order.status];
                    return (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {StatusIcon && <StatusIcon className="w-5 h-5 text-gray-600" />}
                            <span className="font-medium text-gray-900">{order.id}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div>
                            <p className="font-medium text-gray-900">{order.customer}</p>
                            <p className="text-sm text-gray-500">{order.address}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-900">{order.items} items</td>
                        <td className="py-4 px-6 text-gray-900 font-semibold">₹{order.amount}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${paymentColors[order.payment]}`}>
                            {order.payment}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-gray-900">{order.date}</td>
                        <td className="py-4 px-6">
                          <button className="text-[#262B50] hover:text-[#1a1f3a] font-medium">
                            View Details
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
                Showing <span className="font-medium">{filteredOrders.length === 0 ? 0 : startIndex + 1}</span>
                {' '}to <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredOrders.length)}</span>
                {' '}of <span className="font-medium">{filteredOrders.length}</span> orders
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

export default Orders;
