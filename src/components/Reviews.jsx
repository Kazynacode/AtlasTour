import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLang } from '../i18n';
import featureImage1 from '../assets/WhatsApp Image 2026-07-14 at 23.45.30.jpeg';
import featureImage2 from '../assets/WhatsApp Image 2026-07-14 at 23.45.37.jpeg';
import featureImage3 from '../assets/WhatsApp Image 2026-07-14 at 23.45.44.jpeg';
import featureImage4 from '../assets/WhatsApp Image 2026-07-14 at 23.45.22.jpeg';

export default function Reviews() {
  const { t } = useLang();
  const [currentIdx, setCurrentIdx] = useState(0);

  const reviewsData = t.reviews.items;

  const imageMap = {
    'WhatsApp Image 2026-07-14 at 23.45.30.jpeg': featureImage1,
    'WhatsApp Image 2026-07-14 at 23.45.37.jpeg': featureImage2,
    'WhatsApp Image 2026-07-14 at 23.45.44.jpeg': featureImage3,
    'WhatsApp Image 2026-07-14 at 23.45.22.jpeg': featureImage4
  };

  const prevReview = () => {
    setCurrentIdx(prev => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  const nextReview = () => {
    setCurrentIdx(prev => (prev + 1) % reviewsData.length);
  };

  const review = reviewsData[currentIdx];

  return (
    <section id="reviews" style={{ background: 'var(--bg-navy)' }}>
      <div className="section-container">
        <div className="section-header reveal">
          <span className="section-subtitle">{t.reviews.subtitle}</span>
          <h2 className="section-title">
            {t.reviews.titlePre}<span>{t.reviews.titleSpan}</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>
            {t.reviews.desc}
          </p>
        </div>

        <div className="reviews-slider-container reveal">
          <button className="review-nav-btn btn-prev" onClick={prevReview} aria-label="Previous review">
            <ChevronLeft size={20} />
          </button>

          <div className="review-card glass-panel">
            <div className="review-quote-icon">“</div>

            <div className="review-stars">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>

            <p className="review-text">
              "{review.text}"
            </p>

            <div className="review-user-info">
              <img src={review.avatar} alt={review.name} className="review-avatar" />
              <div>
                <h4 className="review-name">{review.name}</h4>
                <p className="review-tour-name">{review.tour}</p>
              </div>
            </div>
          </div>

          <button className="review-nav-btn btn-next" onClick={nextReview} aria-label="Next review">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dynamic Features Icons */}
        <div className="features-grid" style={{ marginTop: '6rem' }}>
          {t.reviews.features.map((feature, idx) => (
           <div key={idx} className="feature-card glass-panel reveal">
              {imageMap[feature.icon] ? (
                <img src={imageMap[feature.icon]} alt={feature.title} className="feature-image" />
              ) : (
                <div className="feature-icon">{feature.icon}</div>
              )}
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
