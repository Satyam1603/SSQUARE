import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, CalendarCheck } from 'lucide-react';
import { firmInfo } from '../data/firmData';

export default function FloatingActions({ onOpenConsultation }) {
  const [showPill, setShowPill] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowPill(window.scrollY > 250);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    const cleanPhone = firmInfo.phone.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello S SQUARE Team! I would like to consult on Taxation and Accounting services.`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  if (!showPill) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 animate-fadeIn">
      
      {/* Direct Call Button */}
      <a
        href={`tel:${firmInfo.phone.replace(/\s+/g, '')}`}
        className="w-12 h-12 rounded-full bg-navy-950 border border-gold-500/50 text-gold-400 hover:text-white hover:bg-navy-900 shadow-xl flex items-center justify-center transition-all transform hover:scale-110"
        title={`Call ${firmInfo.phone}`}
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl flex items-center justify-center transition-all transform hover:scale-110"
        title="Chat on WhatsApp with S SQUARE"
      >
        <MessageSquare className="w-5 h-5" />
      </button>

      {/* Consultation Floating Pill */}
      <button
        onClick={onOpenConsultation}
        className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-navy-950 font-bold px-4 py-2.5 rounded-full shadow-2xl text-xs transition-all transform hover:scale-105"
      >
        <CalendarCheck className="w-4 h-4" />
        <span>Book Consultation</span>
      </button>

    </div>
  );
}
