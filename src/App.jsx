import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import StatsBar from './components/StatsBar';
import AboutSection from './components/AboutSection';
import PosterViewSection from './components/PosterViewSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import TaxCalculatorSection from './components/TaxCalculatorSection';
import TestimonialsSlider from './components/TestimonialsSlider';
import TaxUpdatesSection from './components/TaxUpdatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import FinanceChatbot from './components/FinanceChatbot';
import FeedbackWidget from './components/FeedbackWidget';
import { testimonials as defaultTestimonials } from './data/firmData';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  // Load reviews from localStorage if any, merged with default firm testimonials
  const [testimonialsList, setTestimonialsList] = useState(() => {
    try {
      const saved = localStorage.getItem('ssquare_user_reviews');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...defaultTestimonials];
        }
      }
    } catch (e) {
      console.error('Failed to load stored reviews', e);
    }
    return defaultTestimonials;
  });

  const handleAddReview = (newReview) => {
    setTestimonialsList((prev) => {
      const updated = [newReview, ...prev];
      try {
        const userOnly = updated.filter((r) => r.isUserSubmitted);
        localStorage.setItem('ssquare_user_reviews', JSON.stringify(userOnly));
      } catch (e) {
        console.error('Failed to persist user reviews', e);
      }
      return updated;
    });
  };

  const handleOpenConsultation = (service = '') => {
    setSelectedService(service || 'General Tax & Compliance Advisory');
    setIsConsultationOpen(true);
  };

  const handleSelectServiceForConsultation = (serviceTitle) => {
    setSelectedService(serviceTitle);
    setIsConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-gold-500/20 selection:text-navy-950 font-sans">
      {/* Sticky & Responsive Header */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Dynamic Hero Slider */}
        <HeroSlider onOpenConsultation={() => handleOpenConsultation()} />

        {/* Floating Key Metrics / Stats */}
        <StatsBar />

        {/* About Firm & Ethics */}
        <AboutSection />

        {/* Official Poster & Services (From image1.jpeg & details.txt) */}
        <PosterViewSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* All Practice Areas (Exact list from details.txt) */}
        <ServicesSection onSelectServiceForConsultation={handleSelectServiceForConsultation} />

        {/* Why Choose S SQUARE (From image1.jpeg) */}
        <WhyChooseUs onOpenConsultation={() => handleOpenConsultation()} />

        {/* Client Utility: Income Tax Regime & GST Calculator & Statutory Deadlines */}
        <TaxCalculatorSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* Testimonials & Ratings Slider with Live Submissions */}
        <TestimonialsSlider 
          testimonials={testimonialsList}
          onOpenFeedback={() => setIsFeedbackOpen(true)}
        />

        {/* Tax Updates & FAQs */}
        <TaxUpdatesSection />

        {/* Direct Contact Desk (Phones, WhatsApp, Email, Form) */}
        <ContactSection prefilledService={selectedService} />
      </main>

      {/* Footer with Site by SATYAM BUGDANE */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* Consultation Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialService={selectedService}
      />

      {/* S SQUARE AI Finance & Services Chatbot (Bottom Left Corner, above Rate S SQUARE) */}
      <FinanceChatbot 
        onOpenConsultation={handleOpenConsultation}
        onSelectService={handleSelectServiceForConsultation}
      />

      {/* Floating Small Rating & Feedback Form (Bottom Left Corner) */}
      <FeedbackWidget
        isOpen={isFeedbackOpen}
        onToggle={() => setIsFeedbackOpen((prev) => !prev)}
        onAddReview={handleAddReview}
      />
    </div>
  );
}