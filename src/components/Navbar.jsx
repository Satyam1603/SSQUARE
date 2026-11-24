import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight, 
  CalendarCheck,
  Instagram
} from 'lucide-react';
import { firmInfo } from '../data/firmData';

export default function Navbar({ onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Poster & Services', href: '#poster-view' },
    { name: 'All Practice Areas', href: '#services' },
    { name: 'Why S SQUARE', href: '#why-us' },
    { name: 'Tax Calculators', href: '#calculator' },
    { name: 'Due Dates', href: '#due-dates' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar with Phone, Email, Location & Instagram */}
      <div className="bg-navy-950 text-slate-300 text-xs py-2 px-4 border-b border-navy-800/80 hidden md:block">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-gold-400 font-semibold tracking-wide">
              <span>{firmInfo.name} {firmInfo.titleSuffix}</span>
              <span className="text-slate-400">| {firmInfo.motto}</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              <span>{firmInfo.address.city}, {firmInfo.address.state}</span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a 
              href={`tel:${firmInfo.phone.replace(/\s+/g, '')}`} 
              className="flex items-center gap-1.5 text-slate-200 hover:text-gold-400 transition-colors font-medium"
              title="Call S SQUARE"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{firmInfo.phone}</span>
            </a>
            <span className="text-navy-700">|</span>
            <a 
              href={`mailto:${firmInfo.email}`} 
              className="flex items-center gap-1.5 text-slate-200 hover:text-gold-400 transition-colors font-medium"
              title="Email S SQUARE"
            >
              <Mail className="w-3.5 h-3.5 text-gold-400" />
              <span>{firmInfo.email}</span>
            </a>
            <span className="text-navy-700">|</span>
            <a 
              href={firmInfo.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 text-slate-300 hover:text-gold-400 transition-colors font-medium"
              title="Instagram: @ssquaretaxpro"
            >
              <Instagram className="w-3.5 h-3.5 text-gold-400" />
              <span>{firmInfo.instagram}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-navy-950/95 backdrop-blur-md shadow-xl py-2.5 border-b border-navy-800' 
          : 'bg-navy-950/90 backdrop-blur-sm py-3.5 border-b border-slate-800/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Official Brand Logo */}
          <a href="#home" className="flex items-center gap-3 sm:gap-3.5 group shrink-0">
            <img 
              src={firmInfo.logo} 
              alt="S SQUARE Logo" 
              className="h-10 sm:h-12 w-auto object-contain filter drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)] transition-transform duration-300 group-hover:scale-105 shrink-0"
            />
            <div className="flex flex-col justify-center min-w-0">
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="font-heading text-xl sm:text-2xl font-black tracking-wider text-white group-hover:text-gold-300 transition-colors leading-none whitespace-nowrap">
                  {firmInfo.name}
                </span>
                <span className="hidden sm:inline-block text-[10px] sm:text-xs px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 font-bold border border-gold-500/30 tracking-wide uppercase leading-none whitespace-nowrap">
                  {firmInfo.titleSuffix}
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] tracking-widest uppercase font-semibold text-gold-400/90 mt-1 leading-none whitespace-nowrap">
                {firmInfo.motto}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-2.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-gold-400 hover:bg-navy-900/60 transition-all whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-navy-950 font-bold px-3.5 sm:px-4 py-2 rounded-lg text-xs md:text-sm shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Consultation</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-navy-800 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-navy-950 border-t border-navy-800 px-4 pt-3 pb-6 shadow-2xl animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium text-slate-200 hover:text-gold-400 hover:bg-navy-900 transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
            </div>

            {/* Mobile Contact Quick Links */}
            <div className="mt-4 pt-4 border-t border-navy-800/80 space-y-2">
              <a 
                href={`tel:${firmInfo.phone.replace(/\s+/g, '')}`} 
                className="flex items-center gap-2 text-sm text-gold-400 py-1"
              >
                <Phone className="w-4 h-4" />
                <span>{firmInfo.phone} | {firmInfo.altPhone}</span>
              </a>
              <a 
                href={`mailto:${firmInfo.email}`} 
                className="flex items-center gap-2 text-sm text-slate-300 py-1"
              >
                <Mail className="w-4 h-4" />
                <span>{firmInfo.email}</span>
              </a>

              <a 
                href={firmInfo.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-sm text-gold-400 py-1"
              >
                <Instagram className="w-4 h-4" />
                <span>{firmInfo.instagram}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full mt-3 flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-amber-600 text-navy-950 font-bold py-2.5 px-4 rounded-lg text-sm shadow-md"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Consultation</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
