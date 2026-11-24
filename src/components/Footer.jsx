import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  ArrowUp,
  Instagram,
  Sparkles
} from 'lucide-react';
import { firmInfo } from '../data/firmData';

export default function Footer({ onOpenConsultation }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-slate-400 text-xs border-t border-navy-800">
      
      {/* Top Banner with Motto */}
      <div className="bg-navy-900/95 border-b border-navy-800 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-gold-400" />
            <span className="text-white font-heading font-bold text-sm tracking-wider">
              {firmInfo.name} {firmInfo.titleSuffix}
            </span>
            <span className="text-gold-400 text-xs font-semibold hidden md:inline">
              — {firmInfo.tagline}
            </span>
          </div>

          <div className="text-xs text-gold-400 font-semibold tracking-widest uppercase">
            {firmInfo.motto}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <img 
                src={firmInfo.logo} 
                alt="S SQUARE Logo" 
                className="h-12 sm:h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)] shrink-0" 
              />
              <div className="flex flex-col justify-center min-w-0">
                <span className="font-heading text-xl font-black text-white tracking-wider block leading-none whitespace-nowrap">
                  {firmInfo.name}
                </span>
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-widest block mt-1 leading-none whitespace-nowrap">
                  {firmInfo.titleSuffix}
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs">
              {firmInfo.tagline} Providing expert individual ITR filings, corporate statutory audits, GST compliance, Tally bookkeeping, and CMA project reports for bank loans in {firmInfo.address.city}, {firmInfo.address.state}.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-800 text-gold-400 font-semibold text-xs">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>{firmInfo.motto}</span>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About S SQUARE', href: '#about' },
                { name: 'Official Poster', href: '#poster-view' },
                { name: 'Services', href: '#services' },
                { name: 'Why Choose Us', href: '#why-us' },
                { name: 'Tax Calculator', href: '#calculator' },
                { name: 'Due Dates', href: '#due-dates' },
                { name: 'Contact Desk', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Practice Areas</h4>
            <ul className="space-y-2">
              {[
                'Audit & Assurance (Statutory, Tax, Internal)',
                'Direct Tax & ITR Filing (Individuals & Firms)',
                'Indirect Tax (GST Registration & Returns)',
                'Accounting & Bookkeeping (Tally & BRS)',
                'PAN, MSME Udyam, Shop Act, FSSAI',
                'Project Reports & CMA Data for Bank Loans',
                'Articleship & Student Training Desk'
              ].map((area, i) => (
                <li key={i} className="flex items-start gap-1.5 text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0 mt-1.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Direct Contact</h4>
            
            <div className="space-y-2.5">
              <a 
                href={`tel:${firmInfo.phone.replace(/\s+/g, '')}`} 
                className="flex items-center gap-2.5 text-slate-300 hover:text-gold-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="font-mono font-medium">{firmInfo.phone}</span>
              </a>

              <a 
                href={`tel:${firmInfo.altPhone.replace(/\s+/g, '')}`} 
                className="flex items-center gap-2.5 text-slate-300 hover:text-gold-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="font-mono font-medium">{firmInfo.altPhone}</span>
              </a>

              <a 
                href={`mailto:${firmInfo.email}`} 
                className="flex items-center gap-2.5 text-slate-300 hover:text-gold-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="font-mono text-xs truncate">{firmInfo.email}</span>
              </a>

              <a 
                href={firmInfo.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2.5 text-slate-300 hover:text-gold-400 transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-400 flex-shrink-0" />
                <span className="font-mono">{firmInfo.instagram}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-400 pt-1">
                <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <span>
                  {firmInfo.address.city}, {firmInfo.address.state} - {firmInfo.address.pincode}
                </span>
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs transition-colors"
            >
              Book Free Consultation
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-navy-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} {firmInfo.name} {firmInfo.titleSuffix}. All Rights Reserved. {firmInfo.address.city}, {firmInfo.address.state}.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-gold-400 transition-colors text-xs"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
