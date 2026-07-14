import React, { useState } from 'react';
import { Shield, ChevronRight, ChevronLeft, Send, Check, MessageCircle } from 'lucide-react';
import { useLang } from '../i18n';

const VISA_PRICES = [
  { price: 140000, flag: '🇺🇸', key: 'usa' },
  { price: 140000, flag: '🇬🇧', key: 'uk' },
  { price: 140000, flag: '🇨🇦', key: 'canada' },
  { price: 140000, flag: '🇦🇺', key: 'australia' },
  { price: 140000, flag: '🇳🇿', key: 'nz' },
  { price: 60000, flag: '🇪🇺', key: 'schengen' },
  { price: 50000, flag: '🇰🇷', key: 'korea-visa' },
  { price: 30000, flag: '🇰🇷', key: 'keta' },
  { price: 50000, flag: '🇯🇵', key: 'japan' },
  { price: 40000, flag: '🇸🇦', key: 'saudi' }
];

export default function VisaServices({ onOpenKaspiPay }) {
  const { t } = useLang();
  const [step, setStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    destination: '',
    purpose: '',
    history: '',
    employment: ''
  });

  const handleOptionSelect = (field, value) => {
    setWizardData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleVisaInfo = (visa) => {
    const text = t.wa.visaInfo(visa.flag, t.visas.countries[visa.key], visa.price.toLocaleString('ru-RU'));
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/77781090066?text=${encoded}`, '_blank');
  };

  const handleWhatsAppSubmit = () => {
    const text = t.wa.wizard(wizardData);
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/77781090066?text=${encoded}`, '_blank');
  };

  const isNextDisabled = () => {
    if (step === 1 && !wizardData.destination) return true;
    if (step === 2 && !wizardData.purpose) return true;
    if (step === 3 && !wizardData.history) return true;
    if (step === 4 && !wizardData.employment) return true;
    return false;
  };

  return (
    <section id="visas" className="visa-section">
      <div className="section-container">
        <div className="section-header reveal">
          <span className="section-subtitle">{t.visas.subtitle}</span>
          <h2 className="section-title">
            {t.visas.titlePre}<span>{t.visas.titleSpan}</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>
            {t.visas.desc}
          </p>
        </div>

        <div className="visa-layout">
          {/* Visa Price List panel */}
          <div className="visa-price-panel glass-panel reveal">
            <div className="visa-prices-header">
              <h3>{t.visas.pricesTitle}</h3>
            </div>

            {/* Combo Visa Promo */}
            <div className="combo-promo-box">
              <span className="combo-promo-badge">🔥 АКЦИЯ</span>
              <p className="combo-promo-text">
                Комбо визы: 2 визы по 140 000 ₸ = <strong>250 000 ₸</strong> вместо 280 000 ₸
              </p>
              <span className="combo-promo-save">Экономия 30 000 ₸</span>
            </div>

            <div className="visa-list">
              {VISA_PRICES.map((visa, idx) => (
                <div key={idx} className="visa-item">
                  <div className="visa-country-info">
                    <span className="visa-flag-circle">{visa.flag}</span>
                    <span className="visa-country-name">{t.visas.countries[visa.key]}</span>
                  </div>

                  <div className="visa-price-checkout">
                    <span className="visa-price-amount">{visa.price.toLocaleString('ru-RU')} тг</span>
                    <button
                      className="visa-wa-icon-btn"
                      title={t.visas.askWhatsApp}
                      onClick={() => handleVisaInfo(visa)}
                    >
                      <MessageCircle size={15} />
                    </button>
                    <button
                      className="visa-pay-icon-btn"
                      title={t.visas.payKaspi}
                      onClick={() => onOpenKaspiPay(visa.key)}
                    >
                      ₸
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visa Eligibility / Consultation Wizard */}
          <div id="wizard" className="wizard-panel glass-panel reveal">
            <div className="wizard-progress-bar">
              <div
                className="wizard-progress-fill"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>

            {step === 1 && (
              <div className="wizard-step">
                <h3 className="wizard-step-title">{t.wizard.step1Title}</h3>
                <div className="wizard-options">
                  {t.wizard.step1Options.map((dest) => (
                    <button
                      key={dest}
                      className={`wizard-option-btn ${wizardData.destination === dest ? 'active' : ''}`}
                      onClick={() => handleOptionSelect('destination', dest)}
                    >
                      <span>{dest}</span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="wizard-step">
                <h3 className="wizard-step-title">{t.wizard.step2Title}</h3>
                <div className="wizard-options">
                  {t.wizard.step2Options.map((purpose) => (
                    <button
                      key={purpose}
                      className={`wizard-option-btn ${wizardData.purpose === purpose ? 'active' : ''}`}
                      onClick={() => handleOptionSelect('purpose', purpose)}
                    >
                      <span>{purpose}</span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="wizard-step">
                <h3 className="wizard-step-title">{t.wizard.step3Title}</h3>
                <div className="wizard-options">
                  {t.wizard.step3Options.map((hist) => (
                    <button
                      key={hist}
                      className={`wizard-option-btn ${wizardData.history === hist ? 'active' : ''}`}
                      onClick={() => handleOptionSelect('history', hist)}
                    >
                      <span>{hist}</span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="wizard-step">
                <h3 className="wizard-step-title">{t.wizard.step4Title}</h3>
                <div className="wizard-options">
                  {t.wizard.step4Options.map((emp) => (
                    <button
                      key={emp}
                      className={`wizard-option-btn ${wizardData.employment === emp ? 'active' : ''}`}
                      onClick={() => handleOptionSelect('employment', emp)}
                    >
                      <span>{emp}</span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="wizard-step">
                <h3 className="wizard-step-title">{t.wizard.step5Title}</h3>
                <div className="wizard-summary-card">
                  <div className="wizard-summary-item">
                    <span className="wizard-summary-label">{t.wizard.labelWhere}</span>
                    <span className="wizard-summary-val">{wizardData.destination}</span>
                  </div>
                  <div className="wizard-summary-item">
                    <span className="wizard-summary-label">{t.wizard.labelPurpose}</span>
                    <span className="wizard-summary-val">{wizardData.purpose}</span>
                  </div>
                  <div className="wizard-summary-item">
                    <span className="wizard-summary-label">{t.wizard.labelHistory}</span>
                    <span className="wizard-summary-val">{wizardData.history}</span>
                  </div>
                  <div className="wizard-summary-item">
                    <span className="wizard-summary-label">{t.wizard.labelEmployment}</span>
                    <span className="wizard-summary-val">{wizardData.employment}</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem', textAlign: 'center' }}>
                  {t.wizard.summaryDesc}
                </p>

                <button
                  className="wizard-wa-btn"
                  onClick={handleWhatsAppSubmit}
                >
                  <Send size={16} />
                  <span>{t.wizard.getResults}</span>
                </button>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="wizard-nav-btns">
              {step > 1 && (
                <button className="wizard-back-btn" onClick={prevStep}>
                  <ChevronLeft size={16} />
                  <span>{t.wizard.back}</span>
                </button>
              )}
              {step < 5 && (
                <button
                  className="wizard-next-btn"
                  onClick={nextStep}
                  disabled={isNextDisabled()}
                  style={{ marginLeft: step === 1 ? 'auto' : 'unset' }}
                >
                  <span>{t.wizard.next}</span>
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
