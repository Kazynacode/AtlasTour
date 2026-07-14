import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Send } from 'lucide-react';
import logoImg from '../assets/logo.jpeg';
import { useLang } from '../i18n';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer id="contacts" className="footer">
      <div className="footer-grid">
        {/* Company Column */}
        <div>
          <div className="footer-info-logo">
            <img src={logoImg} alt="Atlas Travel" className="logo-img" />
            <span className="logo-text">ATLAS TRAVEL</span>
          </div>
          <p className="footer-info-desc">
            {t.footer.desc}
          </p>
          <div className="footer-socials">
            <a href="https://www.instagram.com/atlas.travel.kz" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://wa.me/77781090066" target="_blank" rel="noreferrer" className="social-link" aria-label="WhatsApp">
              <Send size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="footer-title">{t.footer.navTitle}</h4>
          <ul className="footer-links">
            <li><a href="#hero">{t.footer.navLinks.home}</a></li>
            <li><a href="#tours">{t.footer.navLinks.tours}</a></li>
            <li><a href="#visas">{t.footer.navLinks.visas}</a></li>
            <li><a href="#wizard">{t.footer.navLinks.wizard}</a></li>
            <li><a href="#reviews">{t.footer.navLinks.reviews}</a></li>
          </ul>
        </div>

        {/* Popular Tours Column */}
        <div>
          <h4 className="footer-title">{t.footer.popularTitle}</h4>
          <ul className="footer-links">
            {t.footer.popularTours.map((tour, idx) => (
              <li key={idx}><a href="#tours">{tour}</a></li>
            ))}
          </ul>
        </div>

        {/* Contacts Column */}
        <div>
          <h4 className="footer-title">{t.footer.contactsTitle}</h4>

          <div className="footer-contact-item">
            <Phone />
            <div>
              <a href="tel:+77781090066" style={{ display: 'block', fontWeight: 600 }}>+7 (778) 109-00-66</a>
              <span style={{ fontSize: '0.8rem' }}>{t.footer.callsWhatsApp}</span>
            </div>
          </div>

          <div className="footer-contact-item">
            <MapPin />
            <div>
              <a
                href="https://2gis.kz/astana/geo/70000001112136853"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'block', fontWeight: 600 }}
              >
                {t.footer.address}
              </a>
              <span style={{ fontSize: '0.8rem' }}>{t.footer.addressDetail}</span>
            </div>
          </div>

          <div className="footer-contact-item">
            <Clock />
            <div>
              <p style={{ fontWeight: 600 }}>{t.footer.workHours}</p>
              <span style={{ fontSize: '0.8rem' }}>{t.footer.dayOff}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Atlas Travel (atlastravel.kz). {t.footer.rights}</p>
        <p>{t.footer.madeWith}</p>
      </div>
    </footer>
  );
}
