import React from 'react';
import { 
  FileText, 
  Building, 
  ShieldCheck, 
  TrendingUp, 
  Scale, 
  Handshake, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { posterHighlights, firmInfo } from '../data/firmData';

const iconMap = [
  FileText,
  Building,
  ShieldCheck,
  TrendingUp,
  Scale,
  Handshake
];

export default function PosterViewSection({ onOpenConsultation }) {
  return (
    <section id="poster-view" className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy-900 via-navy-950 to-slate-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header matching image1 */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-900 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Showcase & Offerings</span>
          </div>
          
          <div className="flex items-center justify-center gap-3 mb-2">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gold-400 tracking-wider uppercase">
              {posterHighlights.tagline}
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-slate-300">
            {posterHighlights.firm} • {firmInfo.motto}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
        </div>

        {/* 2-Column Showcase: Interactive Digital Grid (Left) + High-Res Poster Card (Right) */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: 6 Category Blocks from Image 1 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-navy-800">
              <span className="text-xs font-bold tracking-widest uppercase text-gold-400">
                {posterHighlights.title}
              </span>
              <span className="text-xs text-slate-400">Directly from S SQUARE Official Catalog</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {posterHighlights.categories.map((cat, idx) => {
                const Icon = iconMap[idx % iconMap.length];
                return (
                  <div 
                    key={idx}
                    className="p-5 rounded-2xl bg-navy-950/80 border border-navy-800 hover:border-gold-500/50 transition-all duration-300 group hover:-translate-y-0.5 shadow-lg"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-navy-900 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-heading text-sm font-bold text-white group-hover:text-gold-300 transition-colors">
                        {cat.title}
                      </h4>
                    </div>

                    <ul className="space-y-1.5">
                      {cat.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="text-gold-400 font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Why Choose S SQUARE Banner from Image 1 */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-navy-950 to-navy-900 border border-gold-500/30 shadow-xl">
              <h4 className="font-heading text-sm font-bold text-gold-400 uppercase tracking-wider mb-3">
                WHY CHOOSE S SQUARE?
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Genuine & Transparent Advice</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Customer-Centric Approach</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Professional & Confidential</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Deadline-Oriented</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right: The Complete Image1 Poster Display */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative rounded-3xl overflow-hidden border-2 border-gold-500/50 shadow-2xl group max-w-sm w-full bg-navy-950">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent z-10" />
              
              <img 
                src={firmInfo.poster} 
                alt="S SQUARE Official Services Poster" 
                className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
              />

              <div className="p-4 bg-navy-950 border-t border-navy-800 text-center space-y-2">
                <span className="text-xs font-bold text-gold-400 block tracking-wider uppercase">
                  S SQUARE TAX PROFESSIONALS
                </span>
                <p className="text-[11px] text-slate-400">
                  {firmInfo.email} • {firmInfo.address.city}, {firmInfo.address.state}
                </p>
                <button
                  onClick={onOpenConsultation}
                  className="w-full py-2.5 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
