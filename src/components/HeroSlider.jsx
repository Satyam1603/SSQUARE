import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { heroSlides, firmInfo } from '../data/firmData';

export default function HeroSlider({ onOpenConsultation }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const slide = heroSlides[currentSlide];

  return (
    <section 
      id="home"
      className="relative min-h-[92vh] pt-24 sm:pt-28 pb-16 flex items-center justify-center bg-navy-950 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div 
        className="absolute inset-0 transition-opacity duration-1000 pointer-events-none"
        style={{ background: slide.bgPattern }}
      />
      
      {/* Ambient Lights */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Slide Text & Actions (Left 7 Cols) */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* S SQUARE Badge with Logo */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-navy-900/95 border border-gold-500/50 text-gold-300 text-xs sm:text-sm font-semibold tracking-wide shadow-inner">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
              <span>{slide.badge}</span>
              <span className="text-slate-400">• {firmInfo.motto}</span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl">
              {slide.subtitle}
            </p>

            {/* Highlight Tag */}
            <div className="flex items-center gap-2 text-sm text-gold-400 font-medium">
              <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <span>{slide.highlightText}</span>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={slide.primaryLink}
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-navy-950 font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40 transition-all transform hover:-translate-y-0.5 text-sm sm:text-base"
              >
                <span>{slide.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 border border-slate-600 hover:border-gold-400 bg-navy-900/60 hover:bg-navy-800 text-slate-200 hover:text-white font-semibold px-6 py-3.5 rounded-xl transition-all text-sm sm:text-base backdrop-blur-sm"
              >
                <span>{slide.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Right Showcase Card with S SQUARE Emblem & Quick Overview (Right 5 Cols) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-br from-navy-900/95 via-navy-950/95 to-slate-900/90 border border-gold-500/30 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
              {/* Gold Top Border */}
              <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

              <div className="flex items-center gap-4 pb-5 border-b border-navy-800">
                <img 
                  src={firmInfo.logo} 
                  alt="S SQUARE Logo" 
                  className="h-16 w-auto object-contain flex-shrink-0 drop-shadow-[0_4px_14px_rgba(212,175,55,0.4)]"
                />
                <div className="flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <h2 className="text-white font-heading font-black text-2xl leading-none whitespace-nowrap">
                      {firmInfo.name}
                    </h2>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 font-bold border border-gold-500/30 uppercase leading-none whitespace-nowrap">
                      {firmInfo.titleSuffix}
                    </span>
                  </div>
                  <p className="text-xs text-gold-400 font-semibold mt-1 tracking-wider uppercase whitespace-nowrap">{firmInfo.motto}</p>
                  <p className="text-[11px] text-slate-400">{firmInfo.tagline}</p>
                </div>
              </div>

              {/* Core Pillars List from Details & Poster */}
              <div className="py-5 space-y-3">
                {[
                  "Individual Tax Solutions & Expert ITR Filing",
                  "Business Tax, GST Registration & Monthly Returns",
                  "Statutory, Tax & Bank Stock / Concurrent Audits",
                  "Company Formation (Pvt Ltd, LLP) & MSME Udyam",
                  "Accounting, Tally Books, BRS & Payroll Processing",
                  "Financial Advisory, Project Financing & CMA Data"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <div className="w-4 h-4 rounded-full bg-gold-500/20 border border-gold-500/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Direct Quick Contact at Card Bottom */}
              <div className="pt-4 border-t border-navy-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gold-400" />
                    {firmInfo.phone}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold-400" />
                    {firmInfo.address.city}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400 font-mono truncate max-w-[200px]">
                    {firmInfo.email}
                  </span>
                  <a 
                    href="#poster-view"
                    className="text-xs font-bold text-gold-400 hover:text-gold-300 flex items-center gap-1 transition-colors"
                  >
                    View Official Poster <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Slider Controls */}
        <div className="mt-12 pt-6 border-t border-navy-800/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {heroSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === idx 
                    ? 'w-10 h-2.5 bg-gradient-to-r from-gold-400 to-amber-500 shadow-md shadow-gold-500/50' 
                    : 'w-2.5 h-2.5 bg-navy-700 hover:bg-slate-500'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
            <span className="text-xs text-slate-400 ml-2">
              0{currentSlide + 1} / 0{heroSlides.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-lg bg-navy-900 border border-navy-700 text-slate-300 hover:text-white hover:border-gold-500/60 hover:bg-navy-800 flex items-center justify-center transition-all"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-lg bg-navy-900 border border-navy-700 text-slate-300 hover:text-white hover:border-gold-500/60 hover:bg-navy-800 flex items-center justify-center transition-all"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
