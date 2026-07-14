import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tours from './components/Tours';
import VisaServices from './components/VisaServices';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import KaspiModal from './components/KaspiModal';
import { LanguageProvider } from './i18n';

export default function App() {
  const [kaspiModalOpen, setKaspiModalOpen] = useState(false);
  const [kaspiModalItemId, setKaspiModalItemId] = useState(null);

  // Open Kaspi Pay modal and optionally select a tour/visa
  const openKaspiPay = (itemId = null) => {
    setKaspiModalItemId(itemId);
    setKaspiModalOpen(true);
  };

  const closeKaspiPay = () => {
    setKaspiModalOpen(false);
    setKaspiModalItemId(null);
  };

  // Scroll reveal Intersection Observer setup
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly offset trigger point
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <LanguageProvider>
      <Navbar onOpenKaspiPay={() => openKaspiPay()} />
      
      <Hero />
      
      <Tours 
        onOpenKaspiPay={openKaspiPay} 
      />
      
      <VisaServices onOpenKaspiPay={openKaspiPay} />
      
      <Reviews />
      
      <Footer />

      <KaspiModal 
        isOpen={kaspiModalOpen} 
        onClose={closeKaspiPay} 
        defaultItemId={kaspiModalItemId}
      />
    </LanguageProvider>
  );
}
