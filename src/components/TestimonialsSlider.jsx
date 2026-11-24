import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Quote, 
  MessageSquare, 
  Building, 
  MapPin,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { testimonials as defaultTestimonials, firmInfo } from '../data/firmData';

export default function TestimonialsSlider({ testimonials = defaultTestimonials, onOpenFeedback }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const list = testimonials && testimonials.length > 0 ? testimonials : defaultTestimonials;

  // When testimonials change (e.g. new review added), jump to index 0 to showcase the latest review
  useEffect(() => {
    setCurrentIdx(0);
  }, [list.length]);

  useEffect(() => {
    if (isPaused || list.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % list.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, list.length]);

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + list.length) % list.length);
  };

  const item = list[currentIdx] || list[0];

  return (
    <section 
      id="testimonials"
      className="py-20 sm:py-28 bg-slate-50 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-100 border border-gold-300 text-gold-700 text-xs font-bold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-gold-600" />
            <span>Client Endorsements & Ratings</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
            Trusted by Industry Leaders & Entrepreneurs
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Hear from CFOs, business owners, and startup founders who rely on {firmInfo.name} {firmInfo.titleSuffix} for their statutory audits, GST, and taxation roadmap.
          </p>

          {/* Quick Action to Open Rating Form */}
          {onOpenFeedback && (
            <div className="mt-5">
              <button
                onClick={onOpenFeedback}
                className="inline-flex items-center gap-2 bg-navy-950 hover:bg-navy-900 border border-gold-500/50 text-gold-300 hover:text-white px-4 py-2 rounded-full text-xs font-bold transition-all transform hover:scale-105 shadow-md"
              >
                <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                <span>Write a Review / Rate S SQUARE</span>
                <Sparkles className="w-3 h-3 text-gold-400" />
              </button>
            </div>
          )}
        </div>

        {/* Testimonial Showcase Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-2xl relative">
            
            {/* Giant Watermark Quote */}
            <div className="absolute top-6 right-8 text-slate-100 -z-0 pointer-events-none select-none">
              <Quote className="w-28 h-28 text-slate-100" />
            </div>

            <div className="relative z-10 space-y-6">
              
              {/* Star Rating & Verified Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-amber-500">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-slate-500 ml-2">
                    {item.rating}.0 Star Professional Rating
                  </span>
                </div>

                {item.isUserSubmitted && (
                  <span className="inline-flex items-center gap-1 text-[11px] bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Client Review</span>
                  </span>
                )}
              </div>

              {/* Quote Text */}
              <p className="text-lg sm:text-2xl font-serif text-slate-800 leading-relaxed italic">
                "{item.quote}"
              </p>

              {/* Client Profile */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy-950 text-gold-400 font-heading font-bold text-lg flex items-center justify-center shadow-md shrink-0">
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-navy-950">{item.author}</h4>
                    <p className="text-xs text-slate-500 font-medium">
                      {item.designation} • <span className="text-navy-900 font-semibold">{item.company}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 w-fit shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.location}</span>
                </div>
              </div>

            </div>

            {/* Slider Controls */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              
              {/* Pagination Dots */}
              <div className="flex items-center gap-2">
                {list.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIdx(i)}
                    className={`transition-all duration-300 rounded-full ${
                      currentIdx === i
                        ? 'w-8 h-2 bg-navy-950'
                        : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              {/* Next/Prev Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-navy-950 hover:text-white text-slate-700 flex items-center justify-center transition-all border border-slate-200"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-navy-950 hover:text-white text-slate-700 flex items-center justify-center transition-all border border-slate-200"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}