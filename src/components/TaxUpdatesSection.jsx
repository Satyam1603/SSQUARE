import React, { useState } from 'react';
import { 
  BookOpen, 
  ChevronDown, 
  HelpCircle, 
  ArrowUpRight, 
  Calendar,
  Sparkles
} from 'lucide-react';
import { taxUpdates, faqs } from '../data/firmData';

export default function TaxUpdatesSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="insights" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-100 border border-navy-200 text-navy-800 text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-navy-800" />
            <span>Knowledge & FAQs</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
            Tax Insights & Common Queries
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Stay ahead of regulatory amendments, notification circulars, and understand how our engagement process functions.
          </p>
        </div>

        {/* Section 1: Latest Tax Updates Cards */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-950">
              Latest Statutory Advisories
            </h3>
            <span className="text-xs text-slate-500 font-medium">Updated for current financial period</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {taxUpdates.map((item, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-gold-500/60 hover:bg-white transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="px-2.5 py-1 rounded bg-navy-100 text-navy-900 font-bold uppercase tracking-wider text-[10px]">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </span>
                  </div>

                  <h4 className="font-heading text-base font-bold text-navy-950 mb-2 leading-snug">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/60">
                  <a 
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 hover:text-gold-600 transition-colors"
                  >
                    <span>Read Advisory & Seek Guidance</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Frequently Asked Questions Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Client FAQs</span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-navy-950">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/50 transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-navy-950 hover:bg-slate-100/80 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180 text-navy-950' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
