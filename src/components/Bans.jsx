import React, { useState, useEffect } from 'react';
import '../styles/Bans.css';

const Bans = () => {
  const [bans, setBans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBan, setSelectedBan] = useState(null);
  const itemsPerPage = 12;

  useEffect(() => {
    fetchBans();
  }, []);

  const fetchBans = async () => {
    try {
      // Mock data - replace with real API
      const mockBans = [
        {
          id: 1,
          playerName: 'HackerPlayer',
          playerUuid: '550e8400-e29b-41d4-a716-446655440000',
          bannedBy: 'AdminModerator',
          reason: 'X-ray hack dasturidan foydalanish',
          banType: 'permanent',
          banDate: new Date('2024-01-15T10:30:00'),
          expiryDate: null,
          isActive: true,
          evidence: ['Screenshot of X-ray usage', 'Server log evidence'],
          appealStatus: 'pending',
          lastSeen: new Date('2024-01-15T09:45:00'),
          banCategory: 'cheating'
        },
        {
          id: 2,
          playerName: 'ToxicPlayer',
          playerUuid: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
          bannedBy: 'HelperStaff',
          reason: 'Chat\'da boshqa o\'yinchilarga haqorat qilish va toxic xulq-atvor',
          banType: 'temporary',
          banDate: new Date('2024-01-10T14:20:00'),
          expiryDate: new Date('2024-01-17T14:20:00'),
          isActive: false,
          evidence: ['Chat logs', 'Multiple player reports'],
          appealStatus: 'denied',
          lastSeen: new Date('2024-01-10T14:15:00'),
          banCategory: 'behavior'
        },
        {
          id: 3,
          playerName: 'GrieferKid',
          playerUuid: '123e4567-e89b-12d3-a456-426614174000',
          bannedBy: 'ModeratorOne',
          reason: 'Boshqa o\'yinchilarning qurilmalarini buzish (griefing)',
          banType: 'temporary',
          banDate: new Date('2024-01-12T16:45:00'),
          expiryDate: new Date('2024-01-19T16:45:00'),
          isActive: true,
          evidence: ['WorldGuard logs', 'Player reports', 'Video evidence'],
          appealStatus: 'none',
          lastSeen: new Date('2024-01-12T16:40:00'),
          banCategory: 'griefing'
        },
        {
          id: 4,
          playerName: 'SpammerBot',
          playerUuid: '987fcdeb-51a2-4567-890b-123456789abc',
          bannedBy: 'AutoModerator',
          reason: 'Chat spam va reklama',
          banType: 'temporary',
          banDate: new Date('2024-01-14T08:15:00'),
          expiryDate: new Date('2024-01-16T08:15:00'),
          isActive: false,
          evidence: ['Chat logs', 'Automated detection'],
          appealStatus: 'approved',
          lastSeen: new Date('2024-01-14T08:10:00'),
          banCategory: 'spam'
        },
        {
          id: 5,
          playerName: 'DupeExploit',
          playerUuid: 'abcdef12-3456-789a-bcde-f123456789ab',
          bannedBy: 'AdminChief',
          reason: 'Item duplication glitch\'dan foydalanish',
          banType: 'permanent',
          banDate: new Date('2024-01-08T11:30:00'),
          expiryDate: null,
          isActive: true,
          evidence: ['Server logs', 'Inventory analysis', 'Video proof'],
          appealStatus: 'denied',
          lastSeen: new Date('2024-01-08T11:25:00'),
          banCategory: 'exploiting'
        },
        {
          id: 6,
          playerName: 'AltAccount',
          playerUuid: 'fedcba98-7654-321f-edcb-a987654321fe',
          bannedBy: 'ModeratorTwo',
          reason: 'Ban evade uchun alt account ishlatish',
          banType: 'permanent',
          banDate: new Date('2024-01-13T13:20:00'),
          expiryDate: null,
          isActive: true,
          evidence: ['IP tracking', 'Behavior analysis'],
          appealStatus: 'none',
          lastSeen: new Date('2024-01-13T13:15:00'),
          banCategory: 'evasion'
        }
      ];
      
      setBans(mockBans);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bans:', error);
      setLoading(false);
    }
  };

  const getBanTypeColor = (banType) => {
    switch (banType) {
      case 'permanent': return '#ef4444';
      case 'temporary': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getBanTypeLabel = (banType) => {
    switch (banType) {
      case 'permanent': return 'Doimiy';
      case 'temporary': return 'Vaqtinchalik';
      default: return 'Noma\'lum';
    }
  };

  const getAppealStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#10b981';
      case 'denied': return '#ef4444';
      case 'pending': return '#f59e0b';
      case 'none': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getAppealStatusLabel = (status) => {
    switch (status) {
      case 'approved': return 'Tasdiqlangan';
      case 'denied': return 'Rad etilgan';
      case 'pending': return 'Ko\'rib chiqilmoqda';
      case 'none': return 'Berilmagan';
      default: return 'Noma\'lum';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'cheating': return '🔍';
      case 'behavior': return '💬';
      case 'griefing': return '💣';
      case 'spam': return '📢';
      case 'exploiting': return '🐛';
      case 'evasion': return '🔄';
      default: return '⚠️';
    }
  };

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'cheating': return 'Cheat/Hack';
      case 'behavior': return 'Yomon xulq-atvor';
      case 'griefing': return 'Griefing';
      case 'spam': return 'Spam/Reklama';
      case 'exploiting': return 'Exploit';
      case 'evasion': return 'Ban evade';
      default: return 'Boshqa';
    }
  };

  const getPlayerAvatar = (uuid) => {
    return `https://crafatar.com/avatars/${uuid}?size=64&overlay`;
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor(diff / 60000);

    if (days > 0) return `${days} kun oldin`;
    if (hours > 0) return `${hours} soat oldin`;
    if (minutes > 0) return `${minutes} daqiqa oldin`;
    return 'Hozirgina';
  };

  const getTimeUntilExpiry = (expiryDate) => {
    if (!expiryDate) return null;
    
    const now = new Date();
    const diff = expiryDate - now;
    
    if (diff <= 0) return 'Muddati tugagan';
    
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);

    if (days > 0) return `${days} kun`;
    if (hours > 0) return `${hours} soat`;
    return `${minutes} daqiqa`;
  };

  const filteredBans = bans
    .filter(ban => {
      const matchesSearch = ban.playerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ban.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ban.bannedBy.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = filterType === 'all' || ban.banType === filterType;
      const matchesStatus = filterStatus === 'all' ||
                          (filterStatus === 'active' && ban.isActive) ||
                          (filterStatus === 'expired' && !ban.isActive);
      
      return matchesSearch && matchesType && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return b.banDate - a.banDate;
        case 'player':
          return a.playerName.localeCompare(b.playerName);
        case 'reason':
          return a.reason.localeCompare(b.reason);
        case 'expiry':
          if (!a.expiryDate && !b.expiryDate) return 0;
          if (!a.expiryDate) return 1;
          if (!b.expiryDate) return -1;
          return a.expiryDate - b.expiryDate;
        default:
          return 0;
      }
    });

  const totalPages = Math.ceil(filteredBans.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBans = filteredBans.slice(startIndex, startIndex + itemsPerPage);

  const stats = {
    total: bans.length,
    active: bans.filter(ban => ban.isActive).length,
    permanent: bans.filter(ban => ban.banType === 'permanent').length,
    appeals: bans.filter(ban => ban.appealStatus === 'pending').length
  };

  if (loading) {
    return (
      <div className="bans-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Ban ro'yxati yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bans-container">
      {/* Header */}
      <div className="bans-header">
        <div className="header-content">
          <div className="header-main">
            <h1 className="page-title">
              <span className="title-icon">🚫</span>
              Ban Ro'yxati
            </h1>
            <p className="page-subtitle">
              Server qoidalarini buzgan o'yinchilar ro'yxati va jazo ma'lumotlari
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-section">
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Jami banlar</div>
            </div>
          </div>
          <div className="stat-card active">
            <div className="stat-icon">🔴</div>
            <div className="stat-content">
              <div className="stat-number">{stats.active}</div>
              <div className="stat-label">Faol banlar</div>
            </div>
          </div>
          <div className="stat-card permanent">
            <div className="stat-icon">🔒</div>
            <div className="stat-content">
              <div className="stat-number">{stats.permanent}</div>
              <div className="stat-label">Doimiy banlar</div>
            </div>
          </div>
          <div className="stat-card appeals">
            <div className="stat-icon">📝</div>
            <div className="stat-content">
              <div className="stat-number">{stats.appeals}</div>
              <div className="stat-label">Kutilayotgan appeallar</div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="O'yinchi nomi, sabab yoki moderator bo'yicha qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <div className="filter-controls">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="all">Barcha turlar</option>
            <option value="permanent">Doimiy</option>
            <option value="temporary">Vaqtinchalik</option>
          </select>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">Barcha statuslar</option>
            <option value="active">Faol</option>
            <option value="expired">Tugagan</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="date">Sana bo'yicha</option>
            <option value="player">O'yinchi nomi bo'yicha</option>
            <option value="reason">Sabab bo'yicha</option>
            <option value="expiry">Tugash sanasi bo'yicha</option>
          </select>
        </div>
      </div>

      {/* Bans Grid */}
      <div className="bans-grid">
        {currentBans.map((ban) => (
          <div key={ban.id} className={`ban-card ${ban.isActive ? 'active' : 'expired'}`}>
            <div className="ban-header">
              <div className="player-info">
                <img
                  src={getPlayerAvatar(ban.playerUuid)}
                  alt={ban.playerName}
                  className="player-avatar"
                  onError={(e) => {
                    e.target.src = '/images/default-skin.png';
                  }}
                />
                <div className="player-details">
                  <h3 className="player-name">{ban.playerName}</h3>
                  <div className="ban-meta">
                    <div 
                      className="ban-type-badge"
                      style={{ backgroundColor: getBanTypeColor(ban.banType) }}
                    >
                      {getBanTypeLabel(ban.banType)}
                    </div>
                    <div className="ban-category">
                      <span className="category-icon">{getCategoryIcon(ban.banCategory)}</span>
                      <span className="category-text">{getCategoryLabel(ban.banCategory)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="ban-status">
                <div className={`status-indicator ${ban.isActive ? 'active' : 'expired'}`}>
                  {ban.isActive ? 'Faol' : 'Tugagan'}
                </div>
                {ban.expiryDate && ban.isActive && (
                  <div className="time-remaining">
                    {getTimeUntilExpiry(ban.expiryDate)} qoldi
                  </div>
                )}
              </div>
            </div>

            <div className="ban-reason">
              <h4 className="reason-title">Sabab:</h4>
              <p className="reason-text">{ban.reason}</p>
            </div>

            <div className="ban-details">
              <div className="detail-row">
                <span className="detail-label">
                  <span className="detail-icon">👮</span>
                  Moderator:
                </span>
                <span className="detail-value">{ban.bannedBy}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">
                  <span className="detail-icon">📅</span>
                  Ban sanasi:
                </span>
                <span className="detail-value">{getTimeAgo(ban.banDate)}</span>
              </div>
              
              {ban.expiryDate && (
                <div className="detail-row">
                  <span className="detail-label">
                    <span className="detail-icon">⏰</span>
                    Tugash sanasi:
                  </span>
                  <span className="detail-value">
                    {ban.expiryDate.toLocaleDateString('uz-UZ')}
                  </span>
                </div>
              )}
              
              <div className="detail-row">
                <span className="detail-label">
                  <span className="detail-icon">📝</span>
                  Appeal status:
                </span>
                <span 
                  className="appeal-status"
                  style={{ color: getAppealStatusColor(ban.appealStatus) }}
                >
                  {getAppealStatusLabel(ban.appealStatus)}
                </span>
              </div>
            </div>

            <div className="ban-actions">
              <button 
                onClick={() => setSelectedBan(ban)}
                className="details-btn"
              >
                <span className="btn-icon">👁️</span>
                Batafsil
              </button>
              {ban.appealStatus === 'none' && ban.isActive && (
                <button className="appeal-btn">
                  <span className="btn-icon">📋</span>
                  Appeal berish
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredBans.length === 0 && (
        <div className="no-bans">
          <div className="no-bans-icon">🎉</div>
          <h3 className="no-bans-title">Hech qanday ban topilmadi</h3>
          <p className="no-bans-text">
            {searchTerm || filterType !== 'all' || filterStatus !== 'all'
              ? 'Qidiruv parametrlaringizni o\'zgartiring.'
              : 'Ajoyib! Hozircha hech kim banlanmagan.'}
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            ← Oldingi
          </button>
          
          <div className="pagination-info">
            <span className="page-number">{currentPage}</span>
            <span className="page-separator">/</span>
            <span className="total-pages">{totalPages}</span>
          </div>
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Keyingi →
          </button>
        </div>
      )}

      {/* Ban Details Modal */}
      {selectedBan && (
        <div className="modal-overlay" onClick={() => setSelectedBan(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <span className="modal-icon">🚫</span>
                Ban Tafsilotlari - {selectedBan.playerName}
              </h3>
              <button 
                onClick={() => setSelectedBan(null)}
                className="modal-close"
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <div className="modal-player-info">
                <img
                  src={getPlayerAvatar(selectedBan.playerUuid)}
                  alt={selectedBan.playerName}
                  className="modal-avatar"
                />
                <div className="modal-player-details">
                  <h4 className="modal-player-name">{selectedBan.playerName}</h4>
                  <p className="modal-player-uuid">UUID: {selectedBan.playerUuid}</p>
                </div>
              </div>
              
              <div className="modal-ban-info">
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Ban turi:</span>
                    <span 
                      className="info-value ban-type"
                      style={{ color: getBanTypeColor(selectedBan.banType) }}
                    >
                      {getBanTypeLabel(selectedBan.banType)}
                    </span>
                  </div>
                  
                  <div className="info-item">
                    <span className="info-label">Kategoriya:</span>
                    <span className="info-value">
                      {getCategoryIcon(selectedBan.banCategory)} {getCategoryLabel(selectedBan.banCategory)}
                    </span>
                  </div>
                  
                  <div className="info-item">
                    <span className="info-label">Moderator:</span>
                    <span className="info-value">{selectedBan.bannedBy}</span>
                  </div>
                  
                  <div className="info-item">
                    <span className="info-label">Ban sanasi:</span>
                    <span className="info-value">
                      {selectedBan.banDate.toLocaleDateString('uz-UZ')} {selectedBan.banDate.toLocaleTimeString('uz-UZ')}
                    </span>
                  </div>
                  
                  {selectedBan.expiryDate && (
                    <div className="info-item">
                      <span className="info-label">Tugash sanasi:</span>
                      <span className="info-value">
                        {selectedBan.expiryDate.toLocaleDateString('uz-UZ')} {selectedBan.expiryDate.toLocaleTimeString('uz-UZ')}
                      </span>
                    </div>
                  )}
                  
                  <div className="info-item">
                    <span className="info-label">Appeal status:</span>
                    <span 
                      className="info-value"
                      style={{ color: getAppealStatusColor(selectedBan.appealStatus) }}
                    >
                      {getAppealStatusLabel(selectedBan.appealStatus)}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="modal-reason">
                <h4 className="reason-title">Ban sababi:</h4>
                <p className="reason-text">{selectedBan.reason}</p>
              </div>
              
              {selectedBan.evidence && selectedBan.evidence.length > 0 && (
                <div className="modal-evidence">
                  <h4 className="evidence-title">Dalillar:</h4>
                  <ul className="evidence-list">
                    {selectedBan.evidence.map((evidence, index) => (
                      <li key={index} className="evidence-item">
                        <span className="evidence-icon">📎</span>
                        {evidence}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            <div className="modal-footer">
              {selectedBan.appealStatus === 'none' && selectedBan.isActive && (
                <button className="modal-appeal-btn">
                  <span className="btn-icon">📋</span>
                  Appeal berish
                </button>
              )}
              <button 
                onClick={() => setSelectedBan(null)}
                className="modal-close-btn"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bans;
