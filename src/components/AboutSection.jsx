import React from 'react';
import { 
  Target, 
  Compass, 
  Award, 
  CheckCircle, 
  Users, 
  Clock, 
  ShieldCheck, 
  FileCheck2,
  Sparkles
} from 'lucide-react';
import { firmInfo, whyChooseUsPillars } from '../data/firmData';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-50 relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-950/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-100 border border-gold-300 text-gold-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-gold-600" />
            <span>About The Firm</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
            About {firmInfo.name}
          </h2>
          <p className="text-xs sm:text-sm font-bold text-gold-600 uppercase tracking-widest mt-1">
            {firmInfo.titleSuffix} • {firmInfo.motto}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Dedicated tax professionals, auditors, and financial strategists delivering reliable, confidential, and customer-centric financial solutions in {firmInfo.address.city}, {firmInfo.address.state}.
          </p>
        </div>

        {/* Firm Story & Vision Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-navy-900 leading-snug">
              YOUR FINANCIAL FUTURE, SECURED.
            </h3>
            
            <p className="text-slate-600 leading-relaxed">
              At <strong className="text-navy-950">{firmInfo.name} {firmInfo.titleSuffix}</strong>, we are committed to making taxation, compliance, and accounting straightforward, penalty-free, and profitable for individuals and businesses alike.
            </p>

            <p className="text-slate-600 leading-relaxed">
              Whether you need expert individual ITR filing, complex corporate statutory audits, end-to-end GST compliance and reconciliation, or bank loan CMA project reports, our team provides transparent, deadline-oriented guidance backed by deep statutory acumen.
            </p>

            {/* Vision & Mission Cards */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-navy-950 flex items-center justify-center text-gold-400 mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-navy-950 text-base mb-1">Our Mission</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To empower taxpayers and business owners with genuine, transparent advice, proactive tax savings, and zero-defect compliance.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-slate-200/90 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-navy-950 flex items-center justify-center text-gold-400 mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-navy-950 text-base mb-1">Our Vision</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To be the most trusted financial and taxation advisory partner across Maharashtra, helping our clients Dream, Plan, and Grow.
                </p>
              </div>
            </div>
          </div>

          {/* Right Pillar Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <img src={firmInfo.logo} alt="S SQUARE Logo" className="h-9 w-auto object-contain" />
                  <span className="text-xs font-bold text-navy-950 uppercase tracking-widest">
                    The S SQUARE Pillars
                  </span>
                </div>
                <span className="text-xs font-semibold text-gold-600 bg-gold-100 px-2.5 py-1 rounded">
                  Ethical & Transparent
                </span>
              </div>

              <div className="space-y-3">
                {whyChooseUsPillars.slice(0, 4).map((p, i) => (
                  <div key={i} className="flex gap-3.5 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-navy-950">{p.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-navy-950 text-white flex items-center justify-between">
                <div>
                  <div className="text-xs text-gold-400 font-semibold uppercase tracking-wider">{firmInfo.name} {firmInfo.titleSuffix}</div>
                  <div className="text-sm font-bold">{firmInfo.phone} | {firmInfo.email}</div>
                </div>
                <span className="text-xs px-2.5 py-1 rounded bg-gold-500/20 text-gold-300 font-mono font-semibold">
                  {firmInfo.address.city}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
