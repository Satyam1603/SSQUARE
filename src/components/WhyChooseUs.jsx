import React from 'react';
import { 
  ShieldCheck, 
  Users2, 
  Clock, 
  Lock, 
  FileCheck2, 
  CheckCircle2,
  Sparkles,
  HeartHandshake
} from 'lucide-react';
import { firmInfo } from '../data/firmData';

export default function WhyChooseUs({ onOpenConsultation }) {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Genuine & Transparent Advice",
      desc: "Ethical, clear, and honest counsel with zero hidden charges or ambiguities. We prioritize your financial growth and statutory security above all."
    },
    {
      icon: HeartHandshake,
      title: "Customer-Centric Approach",
      desc: "Every individual taxpayer and enterprise receives dedicated, personalized attention tailored to their unique business model and objectives."
    },
    {
      icon: Lock,
      title: "Professional & Confidential",
      desc: "Strict confidentiality of all accounts, books, income declarations, and tax filings, adhering to the highest professional standards."
    },
    {
      icon: Clock,
      title: "Deadline-Oriented",
      desc: "Zero-delay track record. Our structured compliance calendar guarantees that your monthly, quarterly, and annual returns are filed well in advance."
    },
    {
      icon: Users2,
      title: "Professional Team of Experts",
      desc: "Deep industry knowledge across Direct Tax, GST, Statutory Audits, Bank CMA financing, and Company Law matters under one unified roof."
    },
    {
      icon: FileCheck2,
      title: "Timely & Accurate Results",
      desc: "Proactive verification, robust input tax credit reconciliations (GSTR-2B vs Books), and zero error filings that keep you protected from notices."
    }
  ];

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-navy-950 text-white relative overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-900 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The S SQUARE Edge</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            WHY CHOOSE {firmInfo.name}?
          </h2>
          <p className="text-xs sm:text-sm font-bold text-gold-400 uppercase tracking-widest mt-1">
            {firmInfo.motto}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
          <p className="text-slate-300 text-base sm:text-lg">
            {firmInfo.tagline} Trusted tax professionals and business advisors serving Jalna and across Maharashtra.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-navy-900/80 hover:bg-navy-900 border border-navy-800 hover:border-gold-500/50 rounded-2xl p-6 sm:p-8 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-950 border border-gold-500/30 text-gold-400 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-inner">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-gold-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-navy-900 border border-navy-700/80 rounded-2xl p-4 sm:p-6 max-w-3xl mx-auto shadow-xl">
            <div className="text-left">
              <div className="text-sm font-bold text-white">Have a tax query or need assistance with your business return?</div>
              <div className="text-xs text-slate-400 mt-0.5">Connect directly with our partners for expert advice and compliance support.</div>
            </div>
            <button
              onClick={onOpenConsultation}
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all whitespace-nowrap shadow-md"
            >
              Get in Touch Today
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
