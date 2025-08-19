import React, { useState } from 'react';

// NOTE:
// This component is a JSX conversion of the legacy index.html structure.
// It preserves Bootstrap and Font Awesome class names so it looks the same,
// assuming those CSS files are available globally. You can replace icons/classes
// with your design system later if desired.

const navItems = [
  { id: 'dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
  { id: 'products', icon: 'fas fa-box', label: 'Products' },
  { id: 'orders', icon: 'fas fa-shopping-cart', label: 'Orders' },
  { id: 'customers', icon: 'fas fa-users', label: 'Customers' },
  { id: 'marketing', icon: 'fas fa-bullhorn', label: 'Marketing' },
  { id: 'analytics', icon: 'fas fa-chart-bar', label: 'Analytics' },
  { id: 'settings', icon: 'fas fa-cog', label: 'Settings' },
];

function LegacyIndex() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    mrp: '',
    sellingPrice: '',
    stock: '',
    description: ''
  });
  const [products, setProducts] = useState([
    { id: 1, name: 'Premium Cotton T-Shirt', category: 'Clothing', mrp: 999, sellingPrice: 799, stock: 45, status: 'Active' },
    { id: 2, name: 'Wireless Bluetooth Headphones', category: 'Electronics', mrp: 2999, sellingPrice: 2499, stock: 23, status: 'Active' },
    { id: 3, name: 'Organic Face Cream', category: 'Beauty', mrp: 1299, sellingPrice: 1099, stock: 67, status: 'Active' },
    { id: 4, name: 'Smart Fitness Watch', category: 'Electronics', mrp: 8999, sellingPrice: 7999, stock: 12, status: 'Active' },
    { id: 5, name: 'Designer Handbag', category: 'Fashion', mrp: 3999, sellingPrice: 3499, stock: 8, status: 'Low Stock' }
  ]);
  const [currentPage, setCurrentPage] = useState({
    products: 1,
    orders: 1,
    customers: 1
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Order Received', message: 'Order #12547 from Rajesh Kumar', time: '2 mins ago', type: 'order', read: false },
    { id: 2, title: 'Low Stock Alert', message: 'Designer Handbag stock is running low (8 items)', time: '15 mins ago', type: 'stock', read: false },
    { id: 3, title: 'Payment Received', message: 'Payment of ₹2,499 received for Order #12545', time: '1 hour ago', type: 'payment', read: true }
  ]);

  const itemsPerPage = 5;

  const showPage = (page) => setActivePage(page);
  const toggleSidebar = () => setSidebarOpen((s) => !s);

  const handleAddProduct = () => {
    setShowAddProductModal(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    // Add new product to the products list
    const newProductData = {
      id: products.length + 1,
      name: newProduct.name,
      category: newProduct.category,
      mrp: parseInt(newProduct.mrp),
      sellingPrice: parseInt(newProduct.sellingPrice),
      stock: parseInt(newProduct.stock),
      status: parseInt(newProduct.stock) < 10 ? 'Low Stock' : 'Active'
    };
    
    setProducts(prev => [...prev, newProductData]);
    setShowAddProductModal(false);
    setNewProduct({
      name: '',
      category: '',
      mrp: '',
      sellingPrice: '',
      stock: '',
      description: ''
    });
    alert('Product added successfully!');
  };

  const handleInputChange = (field, value) => {
    setNewProduct(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePageChange = (section, page) => {
    setCurrentPage(prev => ({
      ...prev,
      [section]: page
    }));
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  const handleSignOut = () => {
    if (confirm('Are you sure you want to sign out?')) {
      alert('Signed out successfully!');
      // Here you would typically redirect to login page or clear auth tokens
      window.location.reload();
    }
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const renderPagination = (section, totalItems) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const current = currentPage[section];
    
    if (totalPages <= 1) return null;

    return (
      <nav aria-label="Table pagination">
        <ul className="pagination justify-content-center mt-3">
          <li className={`page-item ${current === 1 ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => handlePageChange(section, current - 1)}
              disabled={current === 1}
            >
              Previous
            </button>
          </li>
          {[...Array(totalPages)].map((_, i) => (
            <li key={i + 1} className={`page-item ${current === i + 1 ? 'active' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => handlePageChange(section, i + 1)}
              >
                {i + 1}
              </button>
            </li>
          ))}
          <li className={`page-item ${current === totalPages ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => handlePageChange(section, current + 1)}
              disabled={current === totalPages}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    );
  };

  return (
    <div className="legacy-index d-flex">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''} d-flex flex-column`} id="sidebar" style={{ height: '100vh' }}>
        <div className="sidebar-header">
          <h4 className="sidebar-title">POCHO</h4>
          <button className="btn btn-link sidebar-toggle d-lg-none" onClick={toggleSidebar}>
            <i className="fas fa-times" />
          </button>
        </div>
        <div className="d-flex flex-column flex-grow-1 overflow-auto">
          <nav className="sidebar-nav">
            <ul className="nav flex-column">
              {navItems.map((item) => (
                <li key={item.id} className="nav-item">
                  <button
                    className={`nav-link btn btn-link text-start w-100 ${activePage === item.id ? 'active' : ''}`}
                    onClick={() => showPage(item.id)}
                  >
                    <i className={item.icon} />
                    <span className="ms-2">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Sign Out Button */}
          <div className="mt-auto p-3 border-top border-secondary">
            <button 
              className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center"
              onClick={handleSignOut}
            >
              <i className="fas fa-sign-out-alt me-2"></i>
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="position-fixed w-100 h-100 d-lg-none" style={{backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1040}} onClick={toggleSidebar}></div>
      )}

      {/* Main Content */}
      <div className="main-content flex-grow-1">
        {/* Header */}
        <header className="header">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-12 col-md-6 mb-2 mb-md-0">
                <div className="d-flex align-items-center">
                  <button className="btn btn-link d-lg-none me-3" onClick={toggleSidebar}>
                    <i className="fas fa-bars" />
                  </button>
                  <div className="search-box flex-grow-1">
                    <i className="fas fa-search" />
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search..."
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="d-flex align-items-center justify-content-end">
                  <div className="notification-icon me-3 position-relative" onClick={toggleNotifications} style={{cursor: 'pointer'}}>
                    <i className="fas fa-bell" />
                    {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
                  </div>
                  <div className="user-profile d-flex align-items-center">
                    <div className="user-avatar">
                      <i className="fas fa-user" />
                    </div>
                    <div className="user-info d-none d-sm-block ms-2">
                      <div className="user-name">Admin User</div>
                      <div className="user-email">admin@example.com</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Notifications Dropdown */}
        {showNotifications && (
          <div className="notifications-dropdown position-fixed" style={{
            top: '70px',
            right: '20px',
            width: '350px',
            maxHeight: '400px',
            backgroundColor: 'white',
            border: '1px solid #dee2e6',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 1060,
            overflowY: 'auto'
          }}>
            <div className="p-3 border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Notifications</h6>
                <button className="btn btn-sm btn-link" onClick={() => setShowNotifications(false)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
            <div className="notifications-list">
              {notifications.length === 0 ? (
                <div className="p-3 text-center text-muted">
                  <i className="fas fa-bell-slash mb-2"></i>
                  <p>No notifications</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`notification-item p-3 border-bottom ${!notification.read ? 'bg-light' : ''}`}
                    onClick={() => markNotificationAsRead(notification.id)}
                    style={{cursor: 'pointer'}}
                  >
                    <div className="d-flex align-items-start">
                      <div className={`notification-icon-type me-2 ${notification.type}`}>
                        <i className={`fas ${
                          notification.type === 'order' ? 'fa-shopping-cart' :
                          notification.type === 'stock' ? 'fa-exclamation-triangle' :
                          notification.type === 'payment' ? 'fa-credit-card' : 'fa-bell'
                        }`}></i>
                      </div>
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between align-items-start">
                          <h6 className="notification-title mb-1">{notification.title}</h6>
                          {!notification.read && <span className="badge badge-primary">New</span>}
                        </div>
                        <p className="notification-message mb-1 text-muted small">{notification.message}</p>
                        <small className="text-muted">{notification.time}</small>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-3 border-top text-center">
              <button className="btn btn-sm btn-outline-primary" onClick={() => {
                setNotifications(prev => prev.map(n => ({ ...n, read: true })));
              }}>
                Mark All as Read
              </button>
            </div>
          </div>
        )}

        {/* Notification Overlay */}
        {showNotifications && (
          <div 
            className="position-fixed w-100 h-100" 
            style={{top: 0, left: 0, zIndex: 1050}} 
            onClick={() => setShowNotifications(false)}
          ></div>
        )}

        {/* Pages */}
        <main className="content">
          {/* Dashboard Page */}
          {activePage === 'dashboard' && (
            <div id="dashboard-page" className="page active">
              <div className="container-fluid">
                <div className="page-header">
                  <h1>Dashboard Overview</h1>
                  <p>Welcome back! Here's what's happening with your store today.</p>
                </div>

                {/* Stats Cards */}
                <div className="row mb-4">
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon revenue">
                          <i className="fas fa-rupee-sign" />
                        </div>
                        <div className="stat-info">
                          <h3>₹2,45,680</h3>
                          <h6>Total Revenue</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-up trend-up" />
                        <span className="trend-up">+12.5%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon orders">
                          <i className="fas fa-shopping-cart" />
                        </div>
                        <div className="stat-info">
                          <h3>156</h3>
                          <h6>Orders Today</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-up trend-up" />
                        <span className="trend-up">+8.2%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon customers">
                          <i className="fas fa-users" />
                        </div>
                        <div className="stat-info">
                          <h3>2,847</h3>
                          <h6>Active Customers</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-up trend-up" />
                        <span className="trend-up">+15.3%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon stock">
                          <i className="fas fa-box" />
                        </div>
                        <div className="stat-info">
                          <h3>23</h3>
                          <h6>Low Stock Items</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-down trend-down" />
                        <span className="trend-down">-5.1%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  {/* Recent Orders */}
                  <div className="col-lg-6 col-md-12 mb-4">
                    <div className="card card-hover">
                      <div className="card-header">
                        <h5>Recent Orders</h5>
                      </div>
                      <div className="card-body">
                        <div className="order-item">
                          <div className="order-info">
                            <div className="order-id">#12547</div>
                            <span className="badge badge-processing">Processing</span>
                            <div className="order-customer">Rajesh Kumar</div>
                            <div className="order-time">2 mins ago</div>
                          </div>
                          <div className="order-amount">₹1,250</div>
                        </div>
                        <div className="order-item">
                          <div className="order-info">
                            <div className="order-id">#12546</div>
                            <span className="badge badge-shipped">Shipped</span>
                            <div className="order-customer">Priya Sharma</div>
                            <div className="order-time">5 mins ago</div>
                          </div>
                          <div className="order-amount">₹890</div>
                        </div>
                        <div className="order-item">
                          <div className="order-info">
                            <div className="order-id">#12545</div>
                            <span className="badge badge-delivered">Delivered</span>
                            <div className="order-customer">Amit Singh</div>
                            <div className="order-time">10 mins ago</div>
                          </div>
                          <div className="order-amount">₹2,100</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="col-lg-6 col-md-12 mb-4">
                    <div className="card card-hover">
                      <div className="card-header">
                        <h5>Quick Actions</h5>
                      </div>
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={handleAddProduct} style={{cursor: 'pointer'}}>
                              <i className="fas fa-plus" />
                              <h6>Add Product</h6>
                              <p>Create new product listing</p>
                            </div>
                          </div>
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={() => {
                              showPage('products');
                              setSidebarOpen(false);
                            }} style={{cursor: 'pointer'}}>
                              <i className="fas fa-box" />
                              <h6>View Products</h6>
                              <p>Manage product catalog</p>
                            </div>
                          </div>
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={() => {
                              showPage('orders');
                              setSidebarOpen(false);
                            }} style={{cursor: 'pointer'}}>
                              <i className="fas fa-shopping-cart" />
                              <h6>Process Orders</h6>
                              <p>Handle pending orders</p>
                            </div>
                          </div>
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={() => {
                              showPage('customers');
                              setSidebarOpen(false);
                            }} style={{cursor: 'pointer'}}>
                              <i className="fas fa-users" />
                              <h6>View Customers</h6>
                              <p>Manage customer data</p>
                            </div>
                          </div>
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={() => {
                              showPage('marketing');
                              setSidebarOpen(false);
                            }} style={{cursor: 'pointer'}}>
                              <i className="fas fa-bullhorn" />
                              <h6>Marketing</h6>
                              <p>Manage campaigns</p>
                            </div>
                          </div>
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={() => {
                              showPage('analytics');
                              setSidebarOpen(false);
                            }} style={{cursor: 'pointer'}}>
                              <i className="fas fa-chart-line" />
                              <h6>View Analytics</h6>
                              <p>Check performance metrics</p>
                            </div>
                          </div>
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={() => {
                              showPage('settings');
                              setSidebarOpen(false);
                            }} style={{cursor: 'pointer'}}>
                              <i className="fas fa-cog" />
                              <h6>Settings</h6>
                              <p>Configure store settings</p>
                            </div>
                          </div>
                          <div className="col-md-6 col-sm-6 col-6 mb-3">
                            <div className="quick-action interactive-element" onClick={() => {
                              alert('Inventory report will be generated!');
                            }} style={{cursor: 'pointer'}}>
                              <i className="fas fa-file-alt" />
                              <h6>Generate Report</h6>
                              <p>Create inventory report</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products Page (header + filters + table head only, as a stub) */}
          {activePage === 'products' && (
            <div id="products-page" className="page">
              <div className="container-fluid">
                <div className="page-header">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h1>Product Management</h1>
                      <p>Manage your product catalog, inventory, and pricing</p>
                    </div>
                    <button className="btn btn-primary" onClick={handleAddProduct}>
                      <i className="fas fa-plus" /> Add Product
                    </button>
                  </div>
                </div>
                <div className="card mb-4">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-lg-6 col-md-12 mb-3">
                        <div className="search-box">
                          <i className="fas fa-search" />
                          <input type="text" className="form-control" placeholder="Search products..." />
                        </div>
                      </div>
                      <div className="col-lg-3 col-md-6 col-sm-6 mb-3">
                        <select className="form-select">
                          <option>All Categories</option>
                          <option>Clothing</option>
                          <option>Electronics</option>
                          <option>Beauty</option>
                        </select>
                      </div>
                      <div className="col-lg-3 col-md-6 col-sm-6 mb-3">
                        <button className="btn btn-outline-secondary w-100">
                          <i className="fas fa-filter" /> More Filters
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card card-hover">
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Category</th>
                          <th>MRP</th>
                          <th>Selling Price</th>
                          <th>Stock</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.slice((currentPage.products - 1) * itemsPerPage, currentPage.products * itemsPerPage).map((product) => (
                          <tr key={product.id}>
                            <td>
                              <div className="product-info">
                                <img src="https://via.placeholder.com/40" alt="Product" className="product-image" />
                                <div className="product-details">
                                  <div className="product-name">{product.name}</div>
                                  <div className="product-sku">SKU: PRD{String(product.id).padStart(3, '0')}</div>
                                </div>
                              </div>
                            </td>
                            <td>{product.category}</td>
                            <td>₹{product.mrp}</td>
                            <td>₹{product.sellingPrice}</td>
                            <td>{product.stock}</td>
                            <td>
                              <span className={`badge ${product.status === 'Active' ? 'badge-active' : 'badge-warning'}`}>
                                {product.status}
                              </span>
                            </td>
                            <td>
                              <div className="action-buttons">
                                <button className="btn btn-sm btn-outline-primary me-1">
                                  <i className="fas fa-edit" />
                                </button>
                                <button className="btn btn-sm btn-outline-danger" onClick={() => {
                                  setProducts(prev => prev.filter(p => p.id !== product.id));
                                  alert('Product deleted successfully!');
                                }}>
                                  <i className="fas fa-trash" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {renderPagination('products', products.length)}
                </div>
              </div>
            </div>
          )}

          {/* Orders Page (header + filters + table head only, as a stub) */}
          {activePage === 'orders' && (
            <div id="orders-page" className="page">
              <div className="container-fluid">
                <div className="page-header">
                  <h1>Order Management</h1>
                  <p>Track and manage all customer orders from processing to delivery</p>
                </div>
                <div className="card card-hover mb-4">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-lg-6 col-md-12 mb-3">
                        <div className="input-group">
                          <span className="input-group-text">
                            <i className="fas fa-search" />
                          </span>
                          <input type="text" className="form-control" placeholder="Search orders by ID, customer name..." />
                        </div>
                      </div>
                      <div className="col-lg-3 col-md-6 col-sm-6 mb-3">
                        <select className="form-select">
                          <option value="all">All Status</option>
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </div>
                      <div className="col-lg-3 col-md-6 col-sm-6 mb-3">
                        <button className="btn btn-outline-secondary w-100">
                          <i className="fas fa-filter" /> More Filters
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card card-hover">
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Items</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Payment</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-box me-2"></i>
                              <strong>#12547</strong>
                            </div>
                          </td>
                          <td>
                            <div>
                              <div className="fw-bold">Rajesh Kumar</div>
                              <small className="text-muted">Mumbai, Maharashtra</small>
                            </div>
                          </td>
                          <td>3 items</td>
                          <td><strong>₹1,250</strong></td>
                          <td><span className="badge badge-processing">Processing</span></td>
                          <td><span className="badge badge-paid">Paid</span></td>
                          <td>2024-01-15</td>
                          <td>
                            <button className="btn btn-sm btn-primary">View Details</button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-truck me-2"></i>
                              <strong>#12546</strong>
                            </div>
                          </td>
                          <td>
                            <div>
                              <div className="fw-bold">Priya Sharma</div>
                              <small className="text-muted">Delhi, New Delhi</small>
                            </div>
                          </td>
                          <td>1 item</td>
                          <td><strong>₹890</strong></td>
                          <td><span className="badge badge-shipped">Shipped</span></td>
                          <td><span className="badge badge-paid">Paid</span></td>
                          <td>2024-01-15</td>
                          <td>
                            <button className="btn btn-sm btn-primary">View Details</button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-check-circle me-2"></i>
                              <strong>#12545</strong>
                            </div>
                          </td>
                          <td>
                            <div>
                              <div className="fw-bold">Amit Singh</div>
                              <small className="text-muted">Bangalore, Karnataka</small>
                            </div>
                          </td>
                          <td>2 items</td>
                          <td><strong>₹2,100</strong></td>
                          <td><span className="badge badge-delivered">Delivered</span></td>
                          <td><span className="badge badge-cod">COD</span></td>
                          <td>2024-01-14</td>
                          <td>
                            <button className="btn btn-sm btn-primary">View Details</button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-clock me-2"></i>
                              <strong>#12544</strong>
                            </div>
                          </td>
                          <td>
                            <div>
                              <div className="fw-bold">Neha Patel</div>
                              <small className="text-muted">Pune, Maharashtra</small>
                            </div>
                          </td>
                          <td>1 item</td>
                          <td><strong>₹650</strong></td>
                          <td><span className="badge badge-pending">Pending</span></td>
                          <td><span className="badge badge-pending">Pending</span></td>
                          <td>2024-01-14</td>
                          <td>
                            <button className="btn btn-sm btn-primary">View Details</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {renderPagination('orders', 15)}
                </div>
              </div>
            </div>
          )}

          {/* Customers Page */}
          {activePage === 'customers' && (
            <div id="customers-page" className="page">
              <div className="container-fluid">
                <div className="page-header">
                  <h1>Customer Management</h1>
                  <p>Manage customer relationships, loyalty points, and segments</p>
                </div>

                {/* Customer Stats */}
                <div className="row mb-4">
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon customers">
                          <i className="fas fa-users"></i>
                        </div>
                        <div className="stat-info">
                          <h3>2,847</h3>
                          <h6>Total Customers</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon vip">
                          <i className="fas fa-crown"></i>
                        </div>
                        <div className="stat-info">
                          <h3>156</h3>
                          <h6>VIP Customers</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon new">
                          <i className="fas fa-user-plus"></i>
                        </div>
                        <div className="stat-info">
                          <h3>234</h3>
                          <h6>New This Month</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon revenue">
                          <i className="fas fa-trophy"></i>
                        </div>
                        <div className="stat-info">
                          <h3>₹18.5L</h3>
                          <h6>Total Revenue</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customers Table */}
                <div className="card card-hover">
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Contact</th>
                          <th>Orders</th>
                          <th>Total Spent</th>
                          <th>Loyalty Points</th>
                          <th>Segment</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="customer-info">
                              <div className="customer-avatar">RK</div>
                              <div>
                                <div className="fw-bold">Rajesh Kumar</div>
                                <small className="text-muted">Joined 2023-06-15</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div>
                              <div>rajesh@example.com</div>
                              <small className="text-muted">+91 98765 43210</small>
                            </div>
                          </td>
                          <td><strong>15</strong></td>
                          <td><strong>₹25,670</strong></td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-trophy text-warning me-1"></i>
                              1,250
                            </div>
                          </td>
                          <td><span className="badge badge-vip">VIP</span></td>
                          <td>
                            <button className="btn btn-sm btn-primary">View Profile</button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="customer-info">
                              <div className="customer-avatar">PS</div>
                              <div>
                                <div className="fw-bold">Priya Sharma</div>
                                <small className="text-muted">Joined 2023-08-22</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div>
                              <div>priya@example.com</div>
                              <small className="text-muted">+91 87654 32109</small>
                            </div>
                          </td>
                          <td><strong>8</strong></td>
                          <td><strong>₹12,340</strong></td>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="fas fa-star text-warning me-1"></i>
                              680
                            </div>
                          </td>
                          <td><span className="badge badge-regular">Regular</span></td>
                          <td>
                            <button className="btn btn-sm btn-primary">View Profile</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {renderPagination('customers', 25)}
                </div>
              </div>
            </div>
          )}

          {/* Marketing Page */}
          {activePage === 'marketing' && (
            <div id="marketing-page" className="page">
              <div className="container-fluid">
                <div className="page-header">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h1>Marketing & Promotions</h1>
                      <p>Create campaigns, manage promotions, and setup product recommendations</p>
                    </div>
                    <button className="btn btn-primary">
                      <i className="fas fa-plus"></i> Create Campaign
                    </button>
                  </div>
                </div>

                {/* Marketing Stats */}
                <div className="row mb-4">
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon campaigns">
                          <i className="fas fa-bullhorn"></i>
                        </div>
                        <div className="stat-info">
                          <h3>12</h3>
                          <h6>Active Campaigns</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon email">
                          <i className="fas fa-envelope"></i>
                        </div>
                        <div className="stat-info">
                          <h3>1,234</h3>
                          <h6>Emails Sent</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon conversion">
                          <i className="fas fa-chart-line"></i>
                        </div>
                        <div className="stat-info">
                          <h3>24.5%</h3>
                          <h6>Conversion Rate</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon revenue">
                          <i className="fas fa-rupee-sign"></i>
                        </div>
                        <div className="stat-info">
                          <h3>₹45,230</h3>
                          <h6>Campaign Revenue</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Active Campaigns */}
                <div className="card card-hover">
                  <div className="card-header">
                    <h5>Active Campaigns</h5>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-lg-6 col-md-12 mb-3">
                        <div className="campaign-card">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="fw-bold">Summer Sale 2024</h6>
                            <span className="badge badge-active">Active</span>
                          </div>
                          <p className="text-muted small">20% off on all summer clothing</p>
                          <div className="d-flex justify-content-between text-sm">
                            <span>Clicks: 1,234</span>
                            <span>Conversions: 156</span>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 col-md-12 mb-3">
                        <div className="campaign-card">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="fw-bold">Electronics Mega Sale</h6>
                            <span className="badge badge-processing">Running</span>
                          </div>
                          <p className="text-muted small">Up to 50% off on electronics</p>
                          <div className="d-flex justify-content-between text-sm">
                            <span>Clicks: 2,567</span>
                            <span>Conversions: 234</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Analytics Page */}
          {activePage === 'analytics' && (
            <div id="analytics-page" className="page">
              <div className="container-fluid">
                <div className="page-header">
                  <h1>Analytics & Reports</h1>
                  <p>Track performance metrics, sales trends, and business insights</p>
                </div>

                {/* Analytics Stats */}
                <div className="row mb-4">
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon revenue">
                          <i className="fas fa-chart-line"></i>
                        </div>
                        <div className="stat-info">
                          <h3>₹8.5L</h3>
                          <h6>Monthly Revenue</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-up trend-up"></i>
                        <span className="trend-up">+18.2%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon visitors">
                          <i className="fas fa-eye"></i>
                        </div>
                        <div className="stat-info">
                          <h3>45,678</h3>
                          <h6>Page Views</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-up trend-up"></i>
                        <span className="trend-up">+25.1%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon conversion">
                          <i className="fas fa-percentage"></i>
                        </div>
                        <div className="stat-info">
                          <h3>3.4%</h3>
                          <h6>Conversion Rate</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-up trend-up"></i>
                        <span className="trend-up">+0.8%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 mb-3">
                    <div className="stat-card card-hover">
                      <div className="stat-content">
                        <div className="stat-icon orders">
                          <i className="fas fa-shopping-bag"></i>
                        </div>
                        <div className="stat-info">
                          <h3>1,567</h3>
                          <h6>Total Orders</h6>
                        </div>
                      </div>
                      <div className="metric-trend">
                        <i className="fas fa-arrow-up trend-up"></i>
                        <span className="trend-up">+12.3%</span>
                        <span className="text-muted">vs last month</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts Section */}
                <div className="row mb-4">
                  <div className="col-lg-8 mb-4">
                    <div className="card card-hover">
                      <div className="card-header">
                        <h5>Revenue Trends</h5>
                      </div>
                      <div className="card-body">
                        <div className="chart-placeholder">
                          <i className="fas fa-chart-area fa-3x text-muted"></i>
                          <p className="text-muted mt-2">Revenue chart visualization would go here</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 mb-4">
                    <div className="card card-hover">
                      <div className="card-header">
                        <h5>Top Categories</h5>
                      </div>
                      <div className="card-body">
                        <div className="category-item d-flex justify-content-between mb-3">
                          <span>Electronics</span>
                          <strong>₹3.2L</strong>
                        </div>
                        <div className="category-item d-flex justify-content-between mb-3">
                          <span>Clothing</span>
                          <strong>₹2.8L</strong>
                        </div>
                        <div className="category-item d-flex justify-content-between mb-3">
                          <span>Beauty</span>
                          <strong>₹1.5L</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings Page */}
          {activePage === 'settings' && (
            <div id="settings-page" className="page">
              <div className="container-fluid">
                <div className="page-header">
                  <h1>Settings</h1>
                  <p>Configure your store settings, payment methods, and preferences</p>
                </div>

                <div className="row">
                  {/* Store Settings */}
                  <div className="col-lg-6 mb-4">
                    <div className="card card-hover">
                      <div className="card-header">
                        <h5>Store Information</h5>
                      </div>
                      <div className="card-body">
                        <form>
                          <div className="mb-3">
                            <label className="form-label">Store Name</label>
                            <input type="text" className="form-control" defaultValue="Commerce Pro" />
                          </div>
                          <div className="mb-3">
                            <label className="form-label">Store Description</label>
                            <textarea className="form-control" rows="3" defaultValue="Your premium e-commerce store"></textarea>
                          </div>
                          <div className="mb-3">
                            <label className="form-label">Contact Email</label>
                            <input type="email" className="form-control" defaultValue="admin@commercepro.com" />
                          </div>
                          <div className="mb-3">
                            <label className="form-label">Phone Number</label>
                            <input type="tel" className="form-control" defaultValue="+91 98765 43210" />
                          </div>
                          <button type="submit" className="btn btn-primary">Save Changes</button>
                        </form>
                      </div>
                    </div>
                  </div>

                  {/* Payment Settings */}
                  <div className="col-lg-6 mb-4">
                    <div className="card card-hover">
                      <div className="card-header">
                        <h5>Payment Methods</h5>
                      </div>
                      <div className="card-body">
                        <div className="payment-method mb-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <i className="fab fa-cc-visa fa-2x me-3 text-primary"></i>
                              <div>
                                <div className="fw-bold">Credit/Debit Cards</div>
                                <small className="text-muted">Visa, Mastercard, Rupay</small>
                              </div>
                            </div>
                            <div className="form-check form-switch">
                              <input className="form-check-input" type="checkbox" defaultChecked />
                            </div>
                          </div>
                        </div>
                        <div className="payment-method mb-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <i className="fas fa-mobile-alt fa-2x me-3 text-success"></i>
                              <div>
                                <div className="fw-bold">UPI Payments</div>
                                <small className="text-muted">PhonePe, GPay, Paytm</small>
                              </div>
                            </div>
                            <div className="form-check form-switch">
                              <input className="form-check-input" type="checkbox" defaultChecked />
                            </div>
                          </div>
                        </div>
                        <div className="payment-method mb-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <i className="fas fa-money-bill fa-2x me-3 text-warning"></i>
                              <div>
                                <div className="fw-bold">Cash on Delivery</div>
                                <small className="text-muted">COD available</small>
                              </div>
                            </div>
                            <div className="form-check form-switch">
                              <input className="form-check-input" type="checkbox" defaultChecked />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="row">
                  <div className="col-12">
                    <div className="card card-hover">
                      <div className="card-header">
                        <h5>Notification Settings</h5>
                      </div>
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-6">
                            <div className="notification-setting mb-3">
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <div className="fw-bold">New Order Alerts</div>
                                  <small className="text-muted">Get notified when new orders arrive</small>
                                </div>
                                <div className="form-check form-switch">
                                  <input className="form-check-input" type="checkbox" defaultChecked />
                                </div>
                              </div>
                            </div>
                            <div className="notification-setting mb-3">
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <div className="fw-bold">Low Stock Alerts</div>
                                  <small className="text-muted">Alert when inventory is running low</small>
                                </div>
                                <div className="form-check form-switch">
                                  <input className="form-check-input" type="checkbox" defaultChecked />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="notification-setting mb-3">
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <div className="fw-bold">Customer Messages</div>
                                  <small className="text-muted">Notifications for customer inquiries</small>
                                </div>
                                <div className="form-check form-switch">
                                  <input className="form-check-input" type="checkbox" defaultChecked />
                                </div>
                              </div>
                            </div>
                            <div className="notification-setting mb-3">
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <div className="fw-bold">Weekly Reports</div>
                                  <small className="text-muted">Receive weekly performance reports</small>
                                </div>
                                <div className="form-check form-switch">
                                  <input className="form-check-input" type="checkbox" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add Product Modal */}
      {showAddProductModal && (
        <div className="modal fade show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} onClick={() => setShowAddProductModal(false)}>
          <div className="modal-dialog modal-lg modal-dialog-scrollable" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-plus me-2"></i>
                  Add New Product
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowAddProductModal(false)}></button>
              </div>
              <form onSubmit={handleProductSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-lg-6 col-md-12 mb-3">
                      <label className="form-label">Product Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter product name"
                        value={newProduct.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-lg-6 col-md-12 mb-3">
                      <label className="form-label">Category *</label>
                      <select
                        className="form-select"
                        value={newProduct.category}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                        required
                      >
                        <option value="">Select Category</option>
                        <option value="Clothing">Clothing</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Beauty">Beauty</option>
                        <option value="Home & Garden">Home & Garden</option>
                        <option value="Sports">Sports</option>
                      </select>
                    </div>
                    <div className="col-lg-6 col-md-12 mb-3">
                      <label className="form-label">MRP (₹) *</label>
                      <input
                        type="number"
                        className="form-control"
                        placeholder="0"
                        value={newProduct.mrp}
                        onChange={(e) => handleInputChange('mrp', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-lg-6 col-md-12 mb-3">
                      <label className="form-label">Selling Price (₹) *</label>
                      <input
                        type="number"
                        className="form-control"
                        placeholder="0"
                        value={newProduct.sellingPrice}
                        onChange={(e) => handleInputChange('sellingPrice', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-lg-6 col-md-12 mb-3">
                      <label className="form-label">Stock Quantity *</label>
                      <input
                        type="number"
                        className="form-control"
                        placeholder="0"
                        value={newProduct.stock}
                        onChange={(e) => handleInputChange('stock', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-lg-6 col-md-12 mb-3">
                      <label className="form-label">Product Image</label>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                      />
                    </div>
                    <div className="col-12 mb-3">
                      <label className="form-label">Product Description</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        placeholder="Enter product description..."
                        value={newProduct.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowAddProductModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <i className="fas fa-save me-2"></i>
                    Add Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LegacyIndex;
