import React, { useState, useEffect } from 'react';
import '../styles/Donate.css';

const Donate = () => {
  const [selectedCategory, setSelectedCategory] = useState('ranks');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('payme');
  const [loading, setLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [packages, setPackages] = useState({
    ranks: [],
    items: [],
    crates: [],
    special: []
  });

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    // Mock data - replace with real API
    setPackages({
      ranks: [
        {
          id: 'vip',
          name: 'VIP',
          description: 'Asosiy VIP imtiyozlari va maxsus buyruqlar',
          price: 50000,
          originalPrice: 75000,
          duration: '30 kun',
          features: [
            'VIP prefix va rang',
            '/fly buyrug\'i',
            '/heal buyrug\'i',
            '/feed buyrug\'i',
            'Maxsus VIP spawn',
            '2x XP bonus',
            'Kit VIP har 24 soatda',
            'Telegram bot orqali server statistika'
          ],
          icon: '💎',
          color: '#FFD700',
          popular: false,
          discount: 33
        },
        {
          id: 'premium',
          name: 'Premium',
          description: 'Kengaytirilgan imtiyozlar va maxsus kontentlar',
          price: 120000,
          originalPrice: 150000,
          duration: '30 kun',
          features: [
            'Premium prefix va rang',
            'Barcha VIP imtiyozlari',
            '/tp <player> buyrug\'i',
            '/tphere <player> buyrug\'i',
            '/god buyrug\'i',
            '3x XP bonus',
            'Kit Premium har 12 soatda',
            'Maxsus Premium dunyo',
            'Creative mode kirish',
            'Maxsus pet va mount'
          ],
          icon: '👑',
          color: '#FF6B6B',
          popular: true,
          discount: 20
        },
        {
          id: 'ultimate',
          name: 'Ultimate',
          description: 'Eng yuqori darajadagi imtiyozlar va barcha kontentlar',
          price: 200000,
          originalPrice: 300000,
          duration: '30 kun',
          features: [
            'Ultimate prefix va rang',
            'Barcha Premium imtiyozlari',
            '/gamemode buyrug\'i',
            '/time buyrug\'i',
            '/weather buyrug\'i',
            '5x XP bonus',
            'Kit Ultimate har 6 soatda',
            'Shaxsiy /warp yaratish',
            'Cheksiz /home',
            'Barcha dunyo va rejimlar',
            'Maxsus Ultimate skin',
            'Yagona Ultimate title'
          ],
          icon: '🔥',
          color: '#8B5CF6',
          popular: false,
          discount: 33
        }
      ],
      items: [
        {
          id: 'diamond_sword',
          name: 'Legendary Diamond Sword',
          description: 'Sharpness V, Unbreaking III, Mending bilan',
          price: 25000,
          features: ['Sharpness V', 'Unbreaking III', 'Mending', 'Custom nomi'],
          icon: '⚔️',
          category: 'Qurollar'
        },
        {
          id: 'diamond_armor',
          name: 'Full Diamond Armor Set',
          description: 'Protection IV bilan to\'liq diamond armor',
          price: 45000,
          features: ['Protection IV', 'Unbreaking III', 'Mending', 'Custom design'],
          icon: '🛡️',
          category: 'Armor'
        },
        {
          id: 'elytra',
          name: 'Enchanted Elytra',
          description: 'Unbreaking III va Mending bilan elytra',
          price: 35000,
          features: ['Unbreaking III', 'Mending', 'Maxsus design', 'Cheksiz parvoz'],
          icon: '🪶',
          category: 'Maxsus'
        },
        {
          id: 'spawner',
          name: 'Iron Golem Spawner',
          description: 'Avtomatik iron farm uchun spawner',
          price: 80000,
          features: ['5 ta spawner', 'O\'rnatish yo\'riqnomasi', '1 oylik kafolat'],
          icon: '🤖',
          category: 'Spawner'
        }
      ],
      crates: [
        {
          id: 'common_crate',
          name: 'Common Crate',
          description: 'Oddiy buyumlar va kichik bonuslar',
          price: 5000,
          features: ['5-10 ta buyum', 'Tools va armor', 'Kichik miqdorda coin'],
          icon: '📦',
          rarity: 'Common'
        },
        {
          id: 'rare_crate',
          name: 'Rare Crate',
          description: 'Noyob buyumlar va yaxshi bonuslar',
          price: 15000,
          features: ['8-15 ta buyum', 'Enchanted items', 'O\'rtacha miqdorda coin', 'Kichik XP bonus'],
          icon: '🎁',
          rarity: 'Rare'
        },
        {
          id: 'legendary_crate',
          name: 'Legendary Crate',
          description: 'Eng noyob buyumlar va katta bonuslar',
          price: 35000,
          features: ['10-20 ta buyum', 'Maxsus enchanted items', 'Katta miqdorda coin', 'Katta XP bonus', '1% chance Ultimate item'],
          icon: '🏆',
          rarity: 'Legendary'
        }
      ],
      special: [
        {
          id: 'name_change',
          name: 'Nickname Change',
          description: 'O\'yindagi ismingizni o\'zgartiring',
          price: 15000,
          features: ['Ixtiyoriy nickname', 'Rang tanlasg', '30 kun amal qiladi'],
          icon: '✏️',
          category: 'Shaxsilashtirish'
        },
        {
          id: 'custom_prefix',
          name: 'Custom Prefix',
          description: 'Shaxsiy prefix yarating',
          price: 20000,
          features: ['20 belgigacha', 'Rang kodi qo\'llab-quvvatlash', 'Emoji qo\'llab-quvvatlash'],
          icon: '🏷️',
          category: 'Shaxsilashtirish'
        },
        {
          id: 'private_world',
          name: 'Private World',
          description: '50x50 shaxsiy dunyo yarating',
          price: 60000,
          features: ['50x50 blok', 'Do\'stlar bilan bo\'lishish', 'Creative mode', '30 kun amal qiladi'],
          icon: '🌍',
          category: 'Dunyo'
        }
      ]
    });
  };

  const categories = [
    { id: 'ranks', name: 'Ranklar', icon: '👑', description: 'VIP va Premium ranklar' },
    { id: 'items', name: 'Buyumlar', icon: '⚔️', description: 'Qurol va armor setlar' },
    { id: 'crates', name: 'Crate\'lar', icon: '🎁', description: 'Tasodifiy buyumlar sandiq' },
    { id: 'special', name: 'Maxsus', icon: '✨', description: 'Noyob imkoniyatlar' }
  ];

  const paymentMethods = [
    { id: 'payme', name: 'Payme', icon: '💳', description: 'Karta orqali to\'lov' },
    { id: 'click', name: 'Click', icon: '📱', description: 'Click ilovasi orqali' },
    { id: 'paypal', name: 'PayPal', icon: '🌐', description: 'Xalqaro to\'lov' },
    { id: 'crypto', name: 'Crypto', icon: '₿', description: 'Cryptocurrency' }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(cart.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    ));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would integrate with real payment APIs
      alert('To\'lov muvaffaqiyatli amalga oshirildi!');
      setCart([]);
      setShowPaymentModal(false);
    } catch (error) {
      alert('To\'lovda xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  const currentPackages = packages[selectedCategory] || [];

  return (
    <div className="donate-container">
      {/* Header */}
      <div className="donate-header">
        <div className="header-content">
          <div className="header-main">
            <h1 className="page-title">
              <span className="title-icon">💎</span>
              Donation Shop
            </h1>
            <p className="page-subtitle">
              Serverni qo'llab-quvvatlang va maxsus imtiyozlar oling
            </p>
          </div>
          
          <div className="server-support-info">
            <div className="support-stat">
              <span className="support-number">245</span>
              <span className="support-label">Bu oyda yordam berganlar</span>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Banner */}
      <div className="benefits-banner">
        <div className="benefit-item">
          <span className="benefit-icon">🚀</span>
          <span className="benefit-text">Darhol yetkazib berish</span>
        </div>
        <div className="benefit-item">
          <span className="benefit-icon">🔒</span>
          <span className="benefit-text">Xavfsiz to'lov</span>
        </div>
        <div className="benefit-item">
          <span className="benefit-icon">🎯</span>
          <span className="benefit-text">24/7 qo'llab-quvvatlash</span>
        </div>
        <div className="benefit-item">
          <span className="benefit-icon">💝</span>
          <span className="benefit-text">Bonus va chegirmalar</span>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="category-nav">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
          >
            <span className="category-icon">{category.icon}</span>
            <div className="category-info">
              <span className="category-name">{category.name}</span>
              <span className="category-desc">{category.description}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Packages Grid */}
        <div className="packages-section">
          <div className="packages-grid">
            {currentPackages.map((pkg) => (
              <div key={pkg.id} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
                {pkg.popular && (
                  <div className="popular-badge">
                    <span className="popular-icon">🔥</span>
                    Mashhur
                  </div>
                )}
                
                {pkg.discount && (
                  <div className="discount-badge">
                    -{pkg.discount}%
                  </div>
                )}

                <div className="package-header">
                  <div className="package-icon" style={{ color: pkg.color }}>
                    {pkg.icon}
                  </div>
                  <h3 className="package-name">{pkg.name}</h3>
                  <p className="package-description">{pkg.description}</p>
                </div>

                <div className="package-pricing">
                  <div className="price-main">
                    <span className="price-current">{formatPrice(pkg.price)}</span>
                    {pkg.originalPrice && (
                      <span className="price-original">{formatPrice(pkg.originalPrice)}</span>
                    )}
                  </div>
                  {pkg.duration && (
                    <div className="price-duration">
                      <span className="duration-icon">⏰</span>
                      {pkg.duration}
                    </div>
                  )}
                </div>

                <div className="package-features">
                  <h4 className="features-title">Nimalar kiradi:</h4>
                  <ul className="features-list">
                    {pkg.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="feature-item">
                        <span className="feature-check">✓</span>
                        {feature}
                      </li>
                    ))}
                    {pkg.features.length > 4 && (
                      <li className="feature-item more-features">
                        +{pkg.features.length - 4} ta ko'proq
                      </li>
                    )}
                  </ul>
                </div>

                <div className="package-actions">
                  <button 
                    onClick={() => setSelectedPackage(pkg)}
                    className="details-btn"
                  >
                    Batafsil
                  </button>
                  <button 
                    onClick={() => addToCart(pkg)}
                    className="add-to-cart-btn"
                  >
                    <span className="btn-icon">🛒</span>
                    Savatga qo'shish
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping Cart */}
        {cart.length > 0 && (
          <div className="cart-section">
            <div className="cart-card">
              <div className="cart-header">
                <h3 className="cart-title">
                  <span className="cart-icon">🛒</span>
                  Savatingiz ({cart.length})
                </h3>
                <button 
                  onClick={() => setCart([])}
                  className="clear-cart-btn"
                >
                  Tozalash
                </button>
              </div>

              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <span className="item-icon">{item.icon}</span>
                      <div className="item-details">
                        <span className="item-name">{item.name}</span>
                        <span className="item-price">{formatPrice(item.price)}</span>
                      </div>
                    </div>
                    <div className="item-controls">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="quantity-btn"
                      >
                        -
                      </button>
                      <span className="item-quantity">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="quantity-btn"
                      >
                        +
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="remove-btn"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <span className="total-label">Jami:</span>
                  <span className="total-price">{formatPrice(getTotalPrice())}</span>
                </div>
                <button 
                  onClick={() => setShowPaymentModal(true)}
                  className="checkout-btn"
                >
                  <span className="btn-icon">💳</span>
                  To'lovga o'tish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Package Details Modal */}
      {selectedPackage && (
        <div className="modal-overlay" onClick={() => setSelectedPackage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <span className="modal-icon">{selectedPackage.icon}</span>
                {selectedPackage.name}
              </h3>
              <button 
                onClick={() => setSelectedPackage(null)}
                className="modal-close"
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <p className="modal-description">{selectedPackage.description}</p>
              
              <div className="modal-features">
                <h4 className="features-title">Barcha imtiyozlar:</h4>
                <ul className="features-list">
                  {selectedPackage.features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="modal-pricing">
                <span className="modal-price">{formatPrice(selectedPackage.price)}</span>
                {selectedPackage.duration && (
                  <span className="modal-duration">/ {selectedPackage.duration}</span>
                )}
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                onClick={() => {
                  addToCart(selectedPackage);
                  setSelectedPackage(null);
                }}
                className="modal-add-btn"
              >
                <span className="btn-icon">🛒</span>
                Savatga qo'shish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="modal-overlay" onClick={() => setShowPaymentModal(false)}>
          <div className="modal-content payment-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <span className="modal-icon">💳</span>
                To'lov usulini tanlang
              </h3>
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="modal-close"
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <div className="payment-methods">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`payment-method ${paymentMethod === method.id ? 'selected' : ''}`}
                  >
                    <span className="method-icon">{method.icon}</span>
                    <div className="method-info">
                      <span className="method-name">{method.name}</span>
                      <span className="method-desc">{method.description}</span>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="payment-summary">
                <h4 className="summary-title">To'lov xulosasi:</h4>
                <div className="summary-items">
                  {cart.map((item) => (
                    <div key={item.id} className="summary-item">
                      <span className="summary-name">{item.name} × {item.quantity}</span>
                      <span className="summary-price">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="summary-total">
                  <span className="total-label">Jami to'lov:</span>
                  <span className="total-amount">{formatPrice(getTotalPrice())}</span>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                onClick={handlePayment}
                disabled={loading}
                className="pay-btn"
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Kutilmoqda...
                  </>
                ) : (
                  <>
                    <span className="btn-icon">💳</span>
                    {formatPrice(getTotalPrice())} to'lash
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Donate;
