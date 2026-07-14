import React, { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';
import { useLang } from '../i18n';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop',
    title: 'Мадейра, Португалия',
  },
  {
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop',
    title: 'Париж, Франция',
  },
  {
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop',
    title: 'Каньоны США',
  },
  {
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop',
    title: 'Бали, Индонезия',
  },
  {
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
    title: 'Киото, Япония',
  }
];

export default function Hero() {
  const { t } = useLang();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Background Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="hero">
      {/* Background Ken Burns Slideshow */}
      <div className="hero-slider">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
          >
            <img src={slide.image} alt={slide.title} className="hero-slide-img" />
          </div>
        ))}
      </div>

      <div className="floating-item item-1 animate-float-slow">✈️</div>
      <div className="floating-item item-2 animate-float">🧭</div>

      {/* Hero Content */}
      <div className="hero-content">
        <span className="hero-badge">{t.hero.badge}</span>
        <h1 className="hero-title">
          {t.hero.titlePre}<span>{t.hero.titleSpan}</span>{t.hero.titlePost}
        </h1>
        <p className="hero-desc">
          {t.hero.desc}
        </p>

        <div className="hero-ctas">
          <a href="#tours" className="glow-btn">
            <Compass size={18} />
            <span>{t.hero.chooseTour}</span>
          </a>
          <a href="https://wa.me/77781090066" target="_blank" rel="noreferrer" className="hero-secondary-btn">
            <span>{t.hero.freeConsult}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
