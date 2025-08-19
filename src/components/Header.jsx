import React, { useEffect, useRef, useState } from 'react';
import { Bell, Search, User, Menu, Check, AlertCircle, Mail, Package } from 'lucide-react';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New order #12345 received', time: '2m ago', type: 'order', read: false },
    { id: 2, title: 'Stock low: Premium Cotton T-Shirt', time: '10m ago', type: 'alert', read: false },
    { id: 3, title: 'Message from Priya Sharma', time: '1h ago', type: 'message', read: true },
  ]);
  const notifRef = useRef(null);
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    if (notifOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [notifOpen]);

  const markAllRead = () => {
    setNotifications((prev) => prev.map(n => ({ ...n, read: true })));
  };

  const renderIcon = (type) => {
    switch (type) {
      case 'order': return <Package className="w-4 h-4 text-blue-600" />;
      case 'alert': return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'message': return <Mail className="w-4 h-4 text-green-600" />;
      default: return <Bell className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text"
              placeholder="Search products, orders, customers..."
              className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-80 md:w-96 max-w-full"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative" ref={notifRef}>
            <button
              className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              onClick={() => setNotifOpen((o) => !o)}
              aria-haspopup="true"
              aria-expanded={notifOpen}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50">
                <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50">
                  <p className="font-semibold text-gray-900">Notifications</p>
                  <button
                    className="text-xs px-2 py-1 rounded-md border hover:bg-gray-100"
                    onClick={markAllRead}
                  >
                    <span className="inline-flex items-center gap-1"><Check className="w-3 h-3" /> Mark all read</span>
                  </button>
                </div>
                <ul className="max-h-80 overflow-auto">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={`px-4 py-3 flex items-start gap-3 ${n.read ? 'bg-white' : 'bg-blue-50'}`}
                    >
                      <div className="mt-0.5">{renderIcon(n.type)}</div>
                      <div className="flex-1">
                        <p className={`text-sm ${n.read ? 'text-gray-700' : 'text-gray-900 font-medium'}`}>{n.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{n.time}</p>
                      </div>
                      {!n.read && <span className="w-2 h-2 bg-blue-500 rounded-full mt-2" />}
                    </li>
                  ))}
                  {notifications.length === 0 && (
                    <li className="px-4 py-6 text-center text-sm text-gray-600">No notifications</li>
                  )}
                </ul>
                <div className="px-4 py-3 border-t bg-white">
                  <button className="w-full text-sm text-[#262B50] hover:text-[#1a1f3a] font-medium">View all</button>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded-lg p-2">
            <div className="w-8 h-8 bg-[#262B50] rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">admin@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

