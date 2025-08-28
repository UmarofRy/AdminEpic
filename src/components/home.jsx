import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const [serverStatus, setServerStatus] = useState(null);
  const [leaderboards, setLeaderboards] = useState({
    kills: [],
    playtime: [],
    coins: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServerStatus();
    fetchLeaderboards();
    
    const interval = setInterval(fetchServerStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchServerStatus = async () => {
    try {
      // Using correct API endpoint for epicmine.fun
      const response = await fetch('https://api.mcsrvstat.us/3/epicmine.fun');
      const data = await response.json();
      setServerStatus(data);
    } catch (error) {
      console.error('Server holatini olishda xatolik:', error);
      // Fallback mock data
      setServerStatus({
        online: true,
        players: { online: 45, max: 100 }
      });
    }
  };

  const fetchLeaderboards = async () => {
    setLeaderboards({
      kills: [
        { username: 'ProGamer_UZ', value: 1247, avatar: 'https://crafatar.com/avatars/853c80ef-3c37-49fd-aa49-938b674adae6?size=64' },
        { username: 'EpikMiner', value: 1156, avatar: 'https://crafatar.com/avatars/069a79f4-44e9-4726-a5be-fca90e38aaf5?size=64' },
        { username: 'BestPlayer', value: 998, avatar: 'https://crafatar.com/avatars/61699b2e-d327-4a01-9f1e-0ea8c3f06bc6?size=64' }
      ],
      playtime: [
        { username: 'TimePlayer', value: '245s 12d', avatar: 'https://crafatar.com/avatars/853c80ef-3c37-49fd-aa49-938b674adae6?size=64' },
        { username: 'ActiveGamer', value: '198s 8d', avatar: 'https://crafatar.com/avatars/069a79f4-44e9-4726-a5be-fca90e38aaf5?size=64' },
        { username: 'PlayerUZ', value: '156s 4d', avatar: 'https://crafatar.com/avatars/61699b2e-d327-4a01-9f1e-0ea8c3f06bc6?size=64' }
      ],
      coins: [
        { username: 'RichPlayer', value: '12,450 tanga', avatar: 'https://crafatar.com/avatars/853c80ef-3c37-49fd-aa49-938b674adae6?size=64' },
        { username: 'Millioner', value: '9,800 tanga', avatar: 'https://crafatar.com/avatars/069a79f4-44e9-4726-a5be-fca90e38aaf5?size=64' },
        { username: 'CoinMaster', value: '7,650 tanga', avatar: 'https://crafatar.com/avatars/61699b2e-d327-4a01-9f1e-0ea8c3f06bc6?size=64' }
      ]
    });
    setLoading(false);
  };

  const copyServerIP = async () => {
    try {
      await navigator.clipboard.writeText('epicmine.fun');
      // Add notification here if needed
    } catch (error) {
      console.error('Nusxalashda xatolik:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Background */}
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <img 
            src="https://wallpaperaccess.com/full/2647114.jpg" 
            alt="Minecraft Background"
            className="hero-bg-image"
          />
        </div>

        {/* Content */}
        <div className="hero-content">
          <div className="hero-logo-container">
            <div className="hero-logo-icon">E</div>
          </div>
          
          <h1 className="hero-title">EPICMINE.FUN</h1>
          
          <p className="hero-subtitle">
            O'zbekistondagi eng kuchli va professional Minecraft serveri
          </p>

          {/* Server Info Card */}
          <div className="server-info-card">
            <div className="server-info-content">
              <div className="server-ip-section">
                <span className="ip-label">Server IP:</span>
                <div className="ip-container">
                  <span className="ip-value">epicmine.fun</span>
                  <button 
                    onClick={copyServerIP}
                    className="ip-copy-button"
                    title="IP manzilni nusxalash"
                  >
                    <svg className="ip-copy-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="server-status-section">
                <div className="server-status-indicator">
                  <div className={`server-status-dot ${serverStatus?.online ? 'online' : 'offline'}`}></div>
                  <span className="server-status-text">
                    {serverStatus?.online ? 'Server faol' : 'Server faol emas'}
                  </span>
                </div>
                <div className="server-players-info">
                  <svg className="server-players-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                  <span className="server-players-count">
                    {serverStatus?.players?.online || 0}/{serverStatus?.players?.max || 100}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hero-actions">
            <button className="play-button">
              <svg className="play-button-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 5v10l8-5-8-5z" />
              </svg>
              Hoziroq O'ynash
            </button>
            <Link to="/rules" className="info-button">
              Qoidalarni O'qish
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-header">
            <h2 className="features-title">Nega EPICMINE.FUN?</h2>
            <p className="features-subtitle">O'zbekistondagi eng yaxshi Minecraft server tajribasi</p>
          </div>
          
          <div className="features-grid">
            {[
              {
                icon: (
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 8V5a3 3 0 00-6 0v3H5a1 1 0 00-1 1v8a1 1 0 001 1h10a1 1 0 001-1V9a1 1 0 00-1-1h-2zM9 5a1 1 0 112 0v3H9V5z" />
                  </svg>
                ),
                title: "Kechikishsiz O'yin",
                description: "Yuqori unumdorlik va barqaror server"
              },
              {
                icon: (
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Xavfsiz Muhit",
                description: "Anti-cheat va professional moderatorlar"
              },
              {
                icon: (
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                ),
                title: "Kunlik Mukofotlar",
                description: "Har kuni bonuslar va sovrinlar"
              },
              {
                icon: (
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                ),
                title: "Faol Hamjamiyat",
                description: "O'zbek tilida qo'llab-quvvatlash"
              }
            ].map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboards */}
      <section className="leaderboards-section">
        <div className="leaderboards-container">
          <div className="leaderboards-header">
            <h2 className="leaderboards-title">Eng Yaxshi O'yinchilar</h2>
            <Link to="/leaderboard" className="view-all-link">
              Barchasini Ko'rish →
            </Link>
          </div>
          
          <div className="leaderboards-grid">
            {[
              { title: "Eng Ko'p O'ldirgan", data: leaderboards.kills, icon: "⚔️" },
              { title: "Eng Ko'p O'ynagan", data: leaderboards.playtime, icon: "⏰" },
              { title: "Eng Boy", data: leaderboards.coins, icon: "💰" }
            ].map((board, boardIndex) => (
              <div key={boardIndex} className="leaderboard-card">
                <h3 className="leaderboard-header">
                  <span className="leaderboard-icon">{board.icon}</span>
                  {board.title}
                </h3>
                <div className="leaderboard-list">
                  {board.data.map((player, index) => (
                    <div key={player.username} className="leaderboard-item">
                      <div className="leaderboard-rank">{index + 1}</div>
                      <img 
                        src={player.avatar} 
                        alt={player.username}
                        className="leaderboard-avatar"
                      />
                      <div className="leaderboard-content">
                        <div className="leaderboard-name">{player.username}</div>
                      </div>
                      <div className="leaderboard-value">
                        {player.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">O'ynashga Tayyormisiz?</h2>
          <p className="cta-description">
            Bizning hamjamiyatga qo'shiling va eng yaxshi Minecraft tajribasini boshdan kechiring!
          </p>
          <div className="cta-actions">
            <Link to="/register" className="cta-primary-button">
              Hoziroq Qo'shilish
            </Link>
            <Link to="/donate" className="cta-secondary-button">
              Serverni Qo'llab-quvvatlash
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
