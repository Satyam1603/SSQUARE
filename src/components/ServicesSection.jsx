import React, { useState } from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  FileSpreadsheet, 
  Building2, 
  PieChart, 
  FileCheck,
  GraduationCap,
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';
import { services, firmInfo } from '../data/firmData';

const iconMap = {
  ShieldCheck,
  TrendingUp,
  FileSpreadsheet,
  Building2,
  PieChart,
  FileCheck,
  GraduationCap
};

export default function ServicesSection({ onSelectServiceForConsultation }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Audit', 'Taxation', 'GST', 'Accounting', 'Registrations', 'Advisory', 'Training'];

  const filteredServices = activeCategory === 'All' 
    ? services 
    : services.filter(s => s.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="services" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-100 border border-navy-200 text-navy-800 text-xs font-bold uppercase tracking-wider mb-3">
            <FileCheck className="w-3.5 h-3.5 text-navy-800" />
            <span>Exact Practice Areas & Scopes</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
            Comprehensive Professional Services
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-gold-600 uppercase tracking-widest mt-1">
            {firmInfo.name} {firmInfo.titleSuffix}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Complete range of professional services from individual tax filing to corporate audit, GST, business registrations, and CMA data for loans.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-navy-950 text-gold-400 shadow-md shadow-navy-950/20 ring-1 ring-gold-400/40'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-950'
              }`}
            >
              {cat === 'All' ? 'All Services' : cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => {
            const Icon = iconMap[service.iconName] || ShieldCheck;
            return (
              <div
                key={service.id}
                className="group bg-slate-50 hover:bg-white rounded-2xl border border-slate-200/90 hover:border-gold-500/60 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center shadow-md group-hover:scale-105 group-hover:bg-navy-900 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="font-heading text-xl font-bold text-navy-950 group-hover:text-gold-600 transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {service.shortDesc}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-200/80 mb-6">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Deliverables Box */}
                  <div className="p-3 rounded-lg bg-navy-950/5 border border-navy-950/10 mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Scope & Deliverables:</span>
                    <p className="text-xs text-slate-700 mt-0.5 font-medium">{service.deliverables}</p>
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => onSelectServiceForConsultation(service.title)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-navy-950 hover:bg-gold-500 text-white hover:text-navy-950 font-bold text-xs transition-all shadow-sm"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Quick Consultation Banner */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-navy-950 via-navy-900 to-slate-900 border border-navy-800 p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
              Need assistance with ITR filing, GST Notice or Bank Project Report?
            </h3>
            <p className="text-sm text-slate-300 max-w-2xl">
              Call our team at <span className="text-gold-400 font-mono font-bold">{firmInfo.phone}</span> or <span className="text-gold-400 font-mono font-bold">{firmInfo.altPhone}</span> for prompt, confidential guidance.
            </p>
          </div>
          <button
            onClick={() => onSelectServiceForConsultation("General Tax & Audit Inquiry")}
            className="flex-shrink-0 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Request Instant Call Back
          </button>
        </div>

      </div>
    </section>
  );
}
