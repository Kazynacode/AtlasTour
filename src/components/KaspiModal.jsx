import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Info, CreditCard } from 'lucide-react';
import { useLang } from '../i18n';

const KASPI_PAY_URL = 'https://pay.kaspi.kz/pay/gankijeu';

const ITEMS_LIST = [
  // Tours
  { id: 'asia', price: 1100000, type: 'tour' },
  { id: 'iceland', price: 1600000, type: 'tour' },
  { id: 'usa', price: 2900000, type: 'tour' },
  { id: 'asia-east', price: 1590000, type: 'tour' },
  { id: 'uk', price: 1490000, type: 'tour' },
  { id: 'south-europe', price: 1500000, type: 'tour' },
  // Visas
  { id: 'usa-v', price: 140000, type: 'visa' },
  { id: 'uk-v', price: 140000, type: 'visa' },
  { id: 'canada-v', price: 140000, type: 'visa' },
  { id: 'australia-v', price: 140000, type: 'visa' },
  { id: 'nz-v', price: 140000, type: 'visa' },
  { id: 'schengen-v', price: 60000, type: 'visa' },
  { id: 'korea-visa-v', price: 50000, type: 'visa' },
  { id: 'keta-v', price: 30000, type: 'visa' },
  { id: 'japan-v', price: 50000, type: 'visa' },
  { id: 'saudi-v', price: 40000, type: 'visa' },
  // Combo Visas (2 visas at 140k each = 250k instead of 280k)
  { id: 'combo-usa-uk', price: 250000, type: 'combo' },
  { id: 'combo-usa-canada', price: 250000, type: 'combo' },
  { id: 'combo-usa-australia', price: 250000, type: 'combo' },
  { id: 'combo-uk-canada', price: 250000, type: 'combo' },
  { id: 'combo-uk-australia', price: 250000, type: 'combo' },
  { id: 'combo-canada-australia', price: 250000, type: 'combo' }
];

// Renders '**bold**' markers inside a translated string as <strong>
function boldify(text) {
  return text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

export default function KaspiModal({ isOpen, onClose, defaultItemId }) {
  const { t } = useLang();
  const [selectedItemId, setSelectedItemId] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (defaultItemId) {
        // Map short IDs to exact item list IDs if needed
        const matched = ITEMS_LIST.find(item =>
          item.id === defaultItemId || item.id === `${defaultItemId}-v`
        );
        setSelectedItemId(matched ? matched.id : ITEMS_LIST[0].id);
      } else {
        setSelectedItemId(ITEMS_LIST[0].id);
      }
    }
  }, [isOpen, defaultItemId]);

  if (!isOpen) return null;

  const currentItem = ITEMS_LIST.find(item => item.id === selectedItemId) || ITEMS_LIST[0];
  const currentName = t.kaspi.items[currentItem.id];

  const handleAskInfo = () => {
    const text = t.wa.kaspiInfo(currentName, currentItem.price.toLocaleString('ru-RU'));
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/77781090066?text=${encoded}`, '_blank');
  };

  const handleSendReceipt = () => {
    const text = t.wa.kaspiReceipt(currentName, currentItem.price.toLocaleString('ru-RU'));
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/77781090066?text=${encoded}`, '_blank');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="kaspi-modal" onClick={(e) => e.stopPropagation()}>
        {/* Kaspi Red Header */}
        <div className="kaspi-modal-header">
          <div className="kaspi-modal-logo">
            kaspi <span>pay</span>
          </div>
          <button className="kaspi-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="kaspi-modal-body">
          {/* Item Selector */}
          <div className="kaspi-select-tour">
            <label htmlFor="service-select">{t.kaspi.selectService}</label>
            <select
              id="service-select"
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
            >
              <optgroup label={t.kaspi.groupTours}>
                {ITEMS_LIST.filter(i => i.type === 'tour').map(item => (
                  <option key={item.id} value={item.id}>{t.kaspi.items[item.id]}</option>
                ))}
              </optgroup>
              <optgroup label={t.kaspi.groupVisas}>
                {ITEMS_LIST.filter(i => i.type === 'visa').map(item => (
                  <option key={item.id} value={item.id}>{t.kaspi.items[item.id]}</option>
                ))}
              </optgroup>
              <optgroup label={t.kaspi.groupCombo}>
                {ITEMS_LIST.filter(i => i.type === 'combo').map(item => (
                  <option key={item.id} value={item.id}>{t.kaspi.items[item.id]}</option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Dynamic Price Box */}
          <div className="kaspi-price-tag">
            <p className="kaspi-price-label">{t.kaspi.toPay}</p>
            <h4 className="kaspi-price-amount">
              {currentItem.price.toLocaleString('ru-RU')} ₸
            </h4>
          </div>

          {/* Kaspi Pay Direct Link */}
          <a
            href={KASPI_PAY_URL}
            target="_blank"
            rel="noreferrer"
            className="kaspi-pay-link-btn"
          >
            <CreditCard size={18} />
            <span>{t.kaspi.payNow}</span>
          </a>
          <p className="kaspi-or-scan">{t.kaspi.orScanQr}</p>

          {/* Vector QR Code */}
          <div className="kaspi-qr-container">
            <a
              href={KASPI_PAY_URL}
              target="_blank"
              rel="noreferrer"
              className="kaspi-qr-box"
            >
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                {/* Border outline */}
                <rect x="5" y="5" width="90" height="90" rx="10" fill="none" stroke="#F14635" strokeWidth="4" />

                {/* Kaspi text in center bottom */}
                <rect x="25" y="80" width="50" height="12" rx="3" fill="#F14635" />
                <text x="50" y="88" fill="#FFF" fontSize="6.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
                  KASPI QR
                </text>

                {/* QR Code markers */}
                {/* Top-Left */}
                <rect x="15" y="15" width="20" height="20" rx="3" fill="#000" />
                <rect x="19" y="19" width="12" height="12" rx="1" fill="#FFF" />
                <rect x="22" y="22" width="6" height="6" rx="1" fill="#000" />

                {/* Top-Right */}
                <rect x="65" y="15" width="20" height="20" rx="3" fill="#000" />
                <rect x="69" y="19" width="12" height="12" rx="1" fill="#FFF" />
                <rect x="72" y="22" width="6" height="6" rx="1" fill="#000" />

                {/* Bottom-Left */}
                <rect x="15" y="52" width="20" height="20" rx="3" fill="#000" />
                <rect x="19" y="56" width="12" height="12" rx="1" fill="#FFF" />
                <rect x="22" y="59" width="6" height="6" rx="1" fill="#000" />

                {/* Center / random QR pixels */}
                <rect x="42" y="20" width="6" height="6" fill="#000" />
                <rect x="52" y="26" width="6" height="6" fill="#000" />
                <rect x="46" y="38" width="6" height="6" fill="#000" />
                <rect x="40" y="50" width="6" height="6" fill="#000" />
                <rect x="54" y="48" width="6" height="6" fill="#000" />
                <rect x="66" y="52" width="6" height="6" fill="#000" />
                <rect x="76" y="58" width="6" height="6" fill="#000" />
                <rect x="50" y="62" width="6" height="6" fill="#000" />
                <rect x="42" y="68" width="6" height="6" fill="#000" />

                {/* Red Target logo in dead center */}
                <circle cx="50" cy="48" r="9" fill="#FFF" />
                <circle cx="50" cy="48" r="6" fill="#F14635" />
                <path d="M47,48 L53,48 M50,45 L50,51" stroke="#FFF" strokeWidth="1.5" />
              </svg>
            </a>

            <p className="kaspi-qr-desc">
              {boldify(t.kaspi.qrDesc)}
            </p>
          </div>

          {/* Kaspi Red Badges */}
          <div className="kaspi-red-badge">
            <span>Red</span> {t.kaspi.redBadge}
          </div>

          {/* Step Instruction */}
          <div style={{ display: 'flex', gap: '0.75rem', background: '#f8fafc', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', width: '100%', border: '1px solid #e2e8f0' }}>
            <Info size={20} style={{ color: '#3b82f6', flexShrink: 0 }} />
            <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: '1.4' }}>
              <strong>{t.kaspi.afterPayTitle}</strong> {t.kaspi.afterPayDesc}
            </p>
          </div>

          {/* WhatsApp Info Request */}
          <button
            className="kaspi-info-btn"
            onClick={handleAskInfo}
          >
            <MessageCircle size={18} />
            <span>{t.kaspi.askInfo}</span>
          </button>

          {/* WhatsApp Checkout Receipt */}
          <button
            className="kaspi-receipt-btn"
            onClick={handleSendReceipt}
          >
            <MessageCircle size={18} />
            <span>{t.kaspi.sendReceipt}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
