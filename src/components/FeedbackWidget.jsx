import React, { useState, useRef, useEffect } from 'react';
import { 
  Star, 
  X, 
  CheckCircle2, 
  MessageSquare, 
  User, 
  Briefcase, 
  MapPin, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { firmInfo } from '../data/firmData';

const serviceOptions = [
  "ITR Filing & Direct Tax",
  "GST Registration & Returns",
  "Statutory & Tax Audit",
  "Company Formation (Pvt Ltd / LLP)",
  "Accounting & Tally Books",
  "CMA Project Report for Bank Loan",
  "Income Tax Notice / Scrutiny Defense",
  "General Financial Advisory"
];

const ratingLabels = {
  1: "Needs Improvement",
  2: "Fair Experience",
  3: "Good & Reliable",
  4: "Very Good & Professional",
  5: "Outstanding & Highly Recommended"
};

export default function FeedbackWidget({ isOpen, onToggle, onAddReview }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [service, setService] = useState(serviceOptions[0]);
  const [location, setLocation] = useState('Jalna, Maharashtra');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const widgetRef = useRef(null);

  // Close when clicking outside IF no data is entered (or if review has already been submitted)
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target)) {
        const hasData = name.trim().length > 0 || comment.trim().length > 0 || designation.trim().length > 0;
        if (!hasData || submitted) {
          onToggle();
        }
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        const hasData = name.trim().length > 0 || comment.trim().length > 0 || designation.trim().length > 0;
        if (!hasData || submitted) {
          onToggle();
        }
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, name, comment, designation, submitted, onToggle]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please provide your name.');
      return;
    }
    if (!comment.trim()) {
      setError('Please share a few words about your experience.');
      return;
    }
    if (comment.trim().length < 10) {
      setError('Feedback should be at least 10 characters long.');
      return;
    }

    setIsSubmitting(true);

    const newReview = {
      id: Date.now(),
      quote: comment.trim(),
      author: name.trim(),
      designation: designation.trim() || 'Valued Client',
      company: service,
      rating: rating,
      location: location.trim() || 'Maharashtra',
      isUserSubmitted: true,
      createdAt: new Date().toISOString()
    };

    setTimeout(() => {
      onAddReview(newReview);
      setIsSubmitting(false);
      setSubmitted(true);

      // Smooth scroll to testimonials
      const testimonialsElem = document.getElementById('testimonials');
      if (testimonialsElem) {
        testimonialsElem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 400);
  };

  const handleResetForm = () => {
    setName('');
    setDesignation('');
    setComment('');
    setRating(5);
    setSubmitted(false);
    setError('');
  };

  return (
    <div className="fixed bottom-6 left-4 sm:left-6 z-40 select-none">
      
      {/* Floating Small Pill Button when closed */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="group flex items-center gap-2 bg-navy-950/95 hover:bg-navy-900 border border-gold-500/60 text-gold-300 hover:text-white px-3.5 py-2.5 rounded-full shadow-2xl text-xs font-bold transition-all transform hover:scale-105 backdrop-blur-md"
          title="Rate S SQUARE & Leave Feedback"
        >
          <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center">
            <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400 group-hover:rotate-12 transition-transform" />
          </div>
          <span className="tracking-wide">Rate S SQUARE</span>
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
        </button>
      )}

      {/* Small-sized Popup Feedback Form when open */}
      {isOpen && (
        <div 
          ref={widgetRef}
          className="w-[calc(100vw-2rem)] sm:w-88 md:w-96 max-h-[calc(100vh-100px)] bg-navy-950 border border-gold-500/40 rounded-2xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden animate-fadeIn backdrop-blur-xl"
        >
          
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-900 via-navy-950 to-slate-900 p-4 border-b border-navy-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-300">
                <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
              </div>
              <div>
                <h3 className="text-white text-sm font-bold tracking-wide">Rate Your Experience</h3>
                <p className="text-[11px] text-gold-400/90 font-medium">{firmInfo.name} Feedback Desk</p>
              </div>
            </div>

            <button
              onClick={onToggle}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-navy-800 transition-colors"
              aria-label="Close Rating Form"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Body / Scrollable Content */}
          <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs">
            
            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-white">Thank You, {name}!</h4>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Your <span className="text-gold-400 font-bold">{rating}-Star review</span> has been successfully added to our Client Endorsements slider.
                </p>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    onClick={() => {
                      onToggle();
                      handleResetForm();
                    }}
                    className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-4 py-2 rounded-lg text-xs transition-colors"
                  >
                    View Review on Site
                  </button>
                  <button
                    onClick={handleResetForm}
                    className="border border-navy-700 hover:bg-navy-800 text-slate-300 px-3 py-2 rounded-lg text-xs transition-colors"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                
                {error && (
                  <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/40 text-rose-300 text-[11px]">
                    {error}
                  </div>
                )}

                {/* Interactive Star Rating */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">
                    Select Your Rating <span className="text-gold-400">*</span>
                  </label>
                  <div className="flex items-center gap-1.5 py-1">
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      const active = (hoverRating || rating) >= starVal;
                      return (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setRating(starVal)}
                          onMouseEnter={() => setHoverRating(starVal)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 text-slate-600 hover:scale-125 transition-transform"
                          aria-label={`${starVal} Star`}
                        >
                          <Star 
                            className={`w-6 h-6 transition-colors ${
                              active ? 'fill-gold-400 text-gold-400 drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]' : 'text-slate-600'
                            }`} 
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-gold-400 font-medium mt-0.5">
                    {ratingLabels[hoverRating || rating]}
                  </p>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Your Full Name <span className="text-gold-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full bg-navy-900/90 border border-navy-700 focus:border-gold-500/60 rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Designation / Business Name */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Profession / Designation / Business Name
                  </label>
                  <div className="relative">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="e.g. Director, Patel Traders"
                      className="w-full bg-navy-900/90 border border-navy-700 focus:border-gold-500/60 rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Service Utilized */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Service Utilized
                  </label>
                  <div className="relative">
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-navy-900 border border-navy-700 focus:border-gold-500/60 rounded-lg px-3 py-2 text-white outline-none transition-colors appearance-none text-xs cursor-pointer"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-navy-950 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    City / Location
                  </label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Jalna, Maharashtra"
                      className="w-full bg-navy-900/90 border border-navy-700 focus:border-gold-500/60 rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Feedback Comment */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Your Review / Feedback <span className="text-gold-400">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us how S SQUARE helped you with taxes, audits, or compliance..."
                    className="w-full bg-navy-900/90 border border-navy-700 focus:border-gold-500/60 rounded-lg p-2.5 text-white placeholder-slate-500 outline-none transition-colors resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-navy-950 font-bold py-2.5 rounded-lg text-xs shadow-lg shadow-gold-500/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-navy-950" />
                  <span>{isSubmitting ? 'Publishing Review...' : 'Publish Feedback & Rating'}</span>
                </button>

                <p className="text-[10px] text-slate-400 text-center">
                  Your feedback directly updates the live client testimonials section.
                </p>
              </form>
            )}

          </div>

        </div>
      )}

    </div>
  );
}