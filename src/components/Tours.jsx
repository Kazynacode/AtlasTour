import React, { useState } from 'react';
import { Calendar, Shield, CreditCard, ChevronRight, MessageCircle, MapPin } from 'lucide-react';
import { useLang } from '../i18n';

const TOURS_DATA = [
  {
    id: 'asia',
    priceMin: 1100000,
    priceMax: 1100000,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop',
    keywords: ['азия', 'бали', 'сингапур', 'куала-лумпур', 'индонезия', 'малайзия']
  },
  {
    id: 'iceland',
    priceMin: 1600000,
    priceMax: 1890000,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop',
    keywords: ['исландия', 'рейкьявик', 'будапешт', 'венгрия', 'европа', 'еуропа', 'ледники']
  },
  {
    id: 'usa',
    priceMin: 2900000,
    priceMax: 3400000,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop',
    keywords: ['сша', 'ақш', 'америка', 'нью-йорк', 'вегас', 'лос-анджелес', 'сан-франциско', 'road trip']
  },
  {
    id: 'asia-east',
    priceMin: 1590000,
    priceMax: 1790000,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop',
    keywords: ['корея', 'япония', 'жапония', 'токио', 'сеул', 'киото', 'осака', 'пусан', 'сакура']
  },
  {
    id: 'uk',
    priceMin: 1490000,
    priceMax: 1690000,
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?q=80&w=600&auto=format&fit=crop',
    keywords: ['великобритания', 'ұлыбритания', 'лондон', 'англия', 'шотландия', 'эдинбург', 'манчестер', 'ливерпуль', 'weeknd', 'ariana']
  },
  {
    id: 'south-europe',
    priceMin: 1500000,
    priceMax: 1700000,
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop',
    keywords: ['европа', 'еуропа', 'южная европа', 'италия', 'рим', 'ватикан', 'флоренция', 'ницца', 'монако', 'испания', 'барселона', 'франция']
  }
];

export default function Tours({ onOpenKaspiPay }) {
  const { t } = useLang();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter logic based on Category selection
  const getFilteredTours = () => {
    let tours = TOURS_DATA;

    // Filter by Category tabs
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'europe') {
        tours = tours.filter(t => t.id === 'iceland' || t.id === 'uk' || t.id === 'south-europe');
      } else if (selectedCategory === 'asia') {
        tours = tours.filter(t => t.id === 'asia' || t.id === 'asia-east');
      } else if (selectedCategory === 'americas') {
        tours = tours.filter(t => t.id === 'usa');
      }
    }

    return tours;
  };

  const filteredTours = getFilteredTours();

  const handleWhatsAppBooking = (tour) => {
    const info = t.tours.data[tour.id];
    const text = t.wa.booking(info.title, info.destinations, info.dates[0]);
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/77781090066?text=${encoded}`, '_blank');
  };

  return (
    <section id="tours" className="section-container">
      <div className="section-header reveal">
        <span className="section-subtitle">{t.tours.subtitle}</span>
        <h2 className="section-title">
          {t.tours.titlePre}<span>{t.tours.titleSpan}</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>
          {t.tours.desc}
        </p>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginBottom: '3rem', flexWrap: 'wrap' }} className="reveal">
        {['all', 'europe', 'asia', 'americas'].map((tabId) => (
          <button
            key={tabId}
            onClick={() => setSelectedCategory(tabId)}
            style={{
              padding: '0.6rem 1.4rem',
              borderRadius: '50px',
              fontWeight: 600,
              fontSize: '0.9rem',
              background: selectedCategory === tabId ? 'var(--gradient-gold-teal)' : 'rgba(255,255,255,0.03)',
              color: selectedCategory === tabId ? 'var(--text-dark)' : 'var(--text-muted)',
              border: '1px solid',
              borderColor: selectedCategory === tabId ? 'transparent' : 'var(--glass-border)'
            }}
          >
            {t.tours.tabs[tabId]}
          </button>
        ))}
      </div>

      {/* Tours Grid */}
      <div className="tours-grid reveal">
        {filteredTours.map((tour) => {
          const info = t.tours.data[tour.id];
          return (
            <div key={tour.id} className="tour-card glass-panel">
              <div
                className="tour-card-bg"
                style={{ backgroundImage: `url(${tour.image})` }}
              />

              <div className="tour-card-content">
                <span className="tour-tag">{info.tag}</span>
                <h3 className="tour-title">{info.title}</h3>
                <p className="tour-destinations">{info.destinations}</p>

                <ul className="tour-details-list">
                  {info.details.map((detail, idx) => (
                    <li key={idx} className="tour-detail-item">
                      <Shield size={14} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="tour-footer">
                  <div className="tour-price-box">
                    <div>
                      <span className="price-label">{t.tours.booking}</span>
                      <span className="price-val">
                        {tour.priceMin === tour.priceMax ? (
                          `${tour.priceMin.toLocaleString('ru-RU')} тг`
                        ) : (
                          `${t.tours.priceFrom} ${tour.priceMin.toLocaleString('ru-RU')} тг`
                        )}
                      </span>
                    </div>
                    {tour.priceMin !== tour.priceMax && (
                      <div style={{ textAlign: 'right' }}>
                        <span className="price-label">{t.tours.standard}</span>
                        <span className="price-val" style={{ fontSize: '1.2rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                          {tour.priceMax.toLocaleString('ru-RU')} тг
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="tour-actions">
                    <button
                      className="wa-book-btn"
                      onClick={() => handleWhatsAppBooking(tour)}
                    >
                      <MessageCircle size={14} />
                      <span>{t.tours.program}</span>
                    </button>

                    <button
                      className="kaspi-btn"
                      style={{ fontSize: '0.8rem', padding: '0.65rem 0.8rem' }}
                      onClick={() => onOpenKaspiPay(tour.id)}
                    >
                      <CreditCard size={14} fill="currentColor" />
                      <span>{t.tours.buy}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
