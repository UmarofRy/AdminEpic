import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/AdminPanel.css';

const AdminPanel = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    onlineUsers: 0,
    totalBans: 0,
    activeBans: 0,
    totalPosts: 0,
    revenue: 0
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    fetchDashboardData();
    fetchNotifications();
  }, []);

  const fetchDashboardData = async () => {
    setStats({
      totalUsers: 1247,
      onlineUsers: 234,
      totalBans: 89,
      activeBans: 12,
      totalPosts: 56,
      revenue: 2450000
    });
  };

  const fetchNotifications = async () => {
    setNotifications([
      {
        id: 1,
        type: 'warning',
        title: 'Yuqori Server Yuki',
        message: 'Server yuki 80% dan oshdi',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        read: false
      },
      {
        id: 2,
        type: 'info',
        title: 'Yangi Foydalanuvchi Ro\'yxati',
        message: 'Bugun 15 ta yangi foydalanuvchi ro\'yxatdan o\'tdi',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        read: false
      },
      {
        id: 3,
        type: 'success',
        title: 'To\'lov Qabul Qilindi',
        message: '50,000 so\'m miqdorida yangi xayriya qabul qilindi',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        read: true
      }
    ]);
  };

  const sidebarItems = [
    {
      id: 'dashboard',
      title: 'Bosh Panel',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      )
    },
    {
      id: 'users',
      title: 'Foydalanuvchilar',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
        </svg>
      )
    },
    {
      id: 'bans',
      title: 'Banlar',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" />
        </svg>
      )
    },
    {
      id: 'rules',
      title: 'Qoidalar',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
          <path d="M4 5a2 2 0 012-2v1a1 1 0 001 1h6a1 1 0 001-1V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zM8 7a1 1 0 000 2h4a1 1 0 100-2H8zm0 4a1 1 0 100 2h4a1 1 0 100-2H8z" />
        </svg>
      )
    },
    {
      id: 'posts',
      title: 'Postlar',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
          <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
        </svg>
      )
    },
    {
      id: 'shop',
      title: 'Do\'kon',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
        </svg>
      )
    },
    {
      id: 'analytics',
      title: 'Tahlillar',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
        </svg>
      )
    },
    {
      id: 'settings',
      title: 'Sozlamalar',
      icon: (
        <svg viewBox="0 0 20 20">
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      )
    }
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'warning':
        return (
          <svg viewBox="0 0 20 20">
            <path d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" />
          </svg>
        );
      case 'success':
        return (
          <svg viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 20 20">
            <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
          </svg>
        );
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('uz-UZ').format(amount) + ' so\'m';
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 60) return `${minutes}d oldin`;
    if (hours < 24) return `${hours}s oldin`;
    return date.toLocaleDateString('uz-UZ');
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Bosh Panel</h1>
        <p className="dashboard-subtitle">Xush kelibsiz, Administrator</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon users">
              <svg viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
              </svg>
            </div>
            <div className="stat-trend positive">
              <svg viewBox="0 0 20 20">
                <path d="M3 3v6h4l1.5-4 5 5V3H3z" />
              </svg>
            </div>
          </div>
          <div className="stat-content">
            <div className="stat-number">{stats.totalUsers.toLocaleString()}</div>
            <div className="stat-label">Jami Foydalanuvchilar</div>
            <div className="stat-sub">{stats.onlineUsers} hozir onlayn</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon revenue">
              <svg viewBox="0 0 20 20">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" />
              </svg>
            </div>
            <div className="stat-trend positive">
              <svg viewBox="0 0 20 20">
                <path d="M3 3v6h4l1.5-4 5 5V3H3z" />
              </svg>
            </div>
          </div>
          <div className="stat-content">
            <div className="stat-number">{formatCurrency(stats.revenue)}</div>
            <div className="stat-label">Oylik Daromad</div>
            <div className="stat-sub">O'tgan oydan +12%</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon bans">
              <svg viewBox="0 0 20 20">
                <path d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" />
              </svg>
            </div>
            <div className="stat-trend negative">
              <svg viewBox="0 0 20 20">
                <path d="M17 17v-6h-4l-1.5 4-5-5v7h10.5z" />
              </svg>
            </div>
          </div>
          <div className="stat-content">
            <div className="stat-number">{stats.activeBans}</div>
            <div className="stat-label">Faol Banlar</div>
            <div className="stat-sub">{stats.totalBans} jami banlar</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon posts">
              <svg viewBox="0 0 20 20">
                <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
              </svg>
            </div>
            <div className="stat-trend neutral">
              <svg viewBox="0 0 20 20">
                <path d="M3 10h14M3 10l-3-3m3 3l-3 3" />
              </svg>
            </div>
          </div>
          <div className="stat-content">
            <div className="stat-number">{stats.totalPosts}</div>
            <div className="stat-label">Blog Postlari</div>
            <div className="stat-sub">5 ta qoralama kutmoqda</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="recent-activity">
          <div className="card-header">
            <h3 className="card-title">So'nggi Faollik</h3>
            <button className="view-all-btn">Barchasini Ko'rish</button>
          </div>
          <div className="activity-list">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="activity-item">
                <div className="activity-avatar">
                  <div className="avatar-placeholder">F</div>
                </div>
                <div className="activity-content">
                  <div className="activity-text">
                    <strong>Foydalanuvchi{item}</strong> yangi hisob yaratdi
                  </div>
                  <div className="activity-time">{item * 5} daqiqa oldin</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="server-performance">
          <div className="card-header">
            <h3 className="card-title">Server Unumdorligi</h3>
            <div className="performance-status online">Faol</div>
          </div>
          <div className="performance-metrics">
            <div className="metric">
              <div className="metric-label">CPU Foydalanish</div>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: '45%' }}></div>
              </div>
              <div className="metric-value">45%</div>
            </div>
            <div className="metric">
              <div className="metric-label">Xotira Foydalanish</div>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: '72%' }}></div>
              </div>
              <div className="metric-value">72%</div>
            </div>
            <div className="metric">
              <div className="metric-label">Disk Foydalanish</div>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: '28%' }}></div>
              </div>
              <div className="metric-value">28%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return renderDashboard();
      case 'users':
        return (
          <div className="section-content">
            <h2>Foydalanuvchi Boshqaruvi</h2>
            <p>Foydalanuvchilarni boshqaring, profillarni ko'ring va ruxsatlarni nazorat qiling.</p>
          </div>
        );
      case 'bans':
        return (
          <div className="section-content">
            <h2>Ban Boshqaruvi</h2>
            <p>O'yinchi banlarini va murojaatlarni ko'ring, tahrirlang va boshqaring.</p>
          </div>
        );
      case 'rules':
        return (
          <div className="section-content">
            <h2>Qoidalar Boshqaruvi</h2>
            <p>Server qoidalari va siyosatlarini yarating, tahrirlang va tartibga soling.</p>
          </div>
        );
      case 'posts':
        return (
          <div className="section-content">
            <h2>Post Boshqaruvi</h2>
            <p>Blog postlari, e'lonlar va yangilik maqolalarini boshqaring.</p>
          </div>
        );
      case 'shop':
        return (
          <div className="section-content">
            <h2>Do'kon Boshqaruvi</h2>
            <p>Mahsulotlar, narxlar va xayriya paketlarini boshqaring.</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="section-content">
            <h2>Tahlillar</h2>
            <p>Batafsil tahlillar va server statistikalarini ko'ring.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="section-content">
            <h2>Sozlamalar</h2>
            <p>Server sozlamalari va admin afzalliklarini konfiguratsiya qiling.</p>
          </div>
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="admin-panel">
      <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="brand-icon">E</div>
            {!sidebarCollapsed && (
              <div className="brand-text">
                <h2>EPICMINE</h2>
                <span>Admin Panel</span>
              </div>
            )}
          </div>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            <svg viewBox="0 0 20 20">
              <path d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
              title={sidebarCollapsed ? item.title : ''}
            >
              <div className="sidebar-icon">{item.icon}</div>
              {!sidebarCollapsed && <span className="sidebar-text">{item.title}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="back-to-site">
            <svg viewBox="0 0 20 20">
              <path d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" />
            </svg>
            {!sidebarCollapsed && <span>Saytga Qaytish</span>}
          </Link>
        </div>
      </div>

      <div className="main-panel">
        <div className="top-bar">
          <div className="search-bar">
            <div className="search-input-wrapper">
              <svg className="search-icon" viewBox="0 0 20 20">
                <path d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" />
              </svg>
              <input
                type="text"
                placeholder="Foydalanuvchilar, postlar, banlarni qidirish..."
                className="search-input"
              />
            </div>
          </div>

          <div className="top-bar-actions">
            <div className="notifications-dropdown">
              <button className="notifications-btn">
                <svg viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
                {notifications.filter(n => !n.read).length > 0 && (
                  <div className="notification-badge">
                    {notifications.filter(n => !n.read).length}
                  </div>
                )}
              </button>
              
              <div className="notifications-panel">
                <div className="notifications-header">
                  <h3>Bildirishnomalar</h3>
                  <button className="mark-all-read">Barchasini o'qilgan deb belgilash</button>
                </div>
                <div className="notifications-list">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`notification-item ${notification.read ? 'read' : 'unread'} ${notification.type}`}
                    >
                      <div className="notification-icon">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="notification-content">
                        <div className="notification-title">{notification.title}</div>
                        <div className="notification-message">{notification.message}</div>
                        <div className="notification-time">{getTimeAgo(notification.timestamp)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="user-menu">
              <button className="user-btn">
                <div className="user-avatar">A</div>
                <span className="user-name">Admin</span>
                <svg className="chevron" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="content-area">
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
