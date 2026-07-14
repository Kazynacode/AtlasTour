import React, { useState, useEffect } from 'react';
import { Menu, X, CreditCard, MessageCircle } from 'lucide-react';
import logoImg from '../assets/logo.jpeg';
import { useLang } from '../i18n';

export default function Navbar({ onOpenKaspiPay }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const waLink = `https://wa.me/77781090066?text=${encodeURIComponent(t.nav.waGreeting)}`;

  const langSwitch = (
    <div className="lang-switch">
      <button
        className={`lang-btn ${lang === 'ru' ? 'active' : ''}`}
        onClick={() => setLang('ru')}
      >
        РУС
      </button>
      <button
        className={`lang-btn ${lang === 'kz' ? 'active' : ''}`}
        onClick={() => setLang('kz')}
      >
        ҚАЗ
      </button>
    </div>
  );

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="logo-link">
          <img src={logoImg} alt="Atlas Travel" className="logo-img" />
          <span className="logo-text">ATLAS TRAVEL</span>
        </a>

        {/* Desktop Links */}
        <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#hero" className="nav-item-link" onClick={handleLinkClick}>{t.nav.home}</a>
          <a href="#tours" className="nav-item-link" onClick={handleLinkClick}>{t.nav.tours}</a>
          <a href="#visas" className="nav-item-link" onClick={handleLinkClick}>{t.nav.visas}</a>
          <a href="#wizard" className="nav-item-link" onClick={handleLinkClick}>{t.nav.wizard}</a>
          <a href="#reviews" className="nav-item-link" onClick={handleLinkClick}>{t.nav.reviews}</a>
          <a href="#contacts" className="nav-item-link" onClick={handleLinkClick}>{t.nav.contacts}</a>
          {mobileMenuOpen && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '2rem', width: '100%', alignItems: 'center' }}>
              {langSwitch}
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="wa-nav-btn"
                style={{ justifyContent: 'center', width: '100%' }}
                onClick={handleLinkClick}
              >
                <MessageCircle size={16} />
                <span>{t.nav.askQuestion}</span>
              </a>
              <button
                className="kaspi-btn nav-kaspi"
                style={{ justifyContent: 'center', width: '100%' }}
                onClick={() => {
                  onOpenKaspiPay();
                  setMobileMenuOpen(false);
                }}
              >
                <CreditCard size={16} />
                <span>Kaspi Pay</span>
              </button>
            </div>
          )}
        </nav>

        {/* Action CTAs */}
        <div className="nav-ctas">
          {langSwitch}
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="wa-nav-btn"
          >
            <MessageCircle size={16} />
            <span>{t.nav.askQuestion}</span>
          </a>
          <button className="kaspi-btn nav-kaspi" onClick={() => onOpenKaspiPay()}>
            <CreditCard size={16} />
            <span>Kaspi Pay</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
