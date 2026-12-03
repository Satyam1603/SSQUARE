import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  Copy, 
  MessageSquare,
  Instagram,
  ArrowRight
} from 'lucide-react';
import { firmInfo, firmLeadership } from '../data/firmData';
import {
  buildInquiryDraft,
  buildGmailComposeUrl,
  buildMailtoUrl,
  submitFormToEmail,
} from '../utils/emailForm';

export default function ContactSection({ prefilledService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: prefilledService || 'Direct Tax & ITR Filing (Individual, Firm, Company)',
    message: ''
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  React.useEffect(() => {
    if (prefilledService) {
      setFormData(prev => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(firmInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitted(false);

    try {
      await submitFormToEmail(
        firmInfo.email,
        `New Website Inquiry: ${formData.service} - ${formData.name}`,
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: formData.service,
          message: formData.message,
        }
      );
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: prefilledService || 'Direct Tax & ITR Filing (Individual, Firm, Company)',
        message: ''
      });
    } catch (err) {
      setSubmitError(
        err?.message && /activat/i.test(err.message)
          ? `One-time email activation pending for ${firmInfo.email}. Please check ${firmInfo.email} inbox and click the FormSubmit confirmation link.`
          : `Could not send online right now (${err?.message || 'network error'}). Please WhatsApp us or email ${firmInfo.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const draft = buildInquiryDraft(firmInfo.name, formData);
  const gmailDraftUrl = buildGmailComposeUrl(firmInfo.email, draft.subject, draft.body);
  const mailtoDraftUrl = buildMailtoUrl(firmInfo.email, draft.subject, draft.body);

  const handleWhatsApp = (targetPhone = '919284693272') => {
    const text = encodeURIComponent(
      `Hello S SQUARE Team, I would like to consult on ${formData.service || 'Tax & Accounting services'}.`
    );
    window.open(`https://wa.me/${targetPhone}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-950 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Phone className="w-3.5 h-3.5" />
            <span>Direct Client Desk</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            GET IN TOUCH TODAY!
          </h2>
          <p className="text-xs sm:text-sm font-bold text-gold-400 uppercase tracking-widest mt-1">
            {firmInfo.name} {firmInfo.titleSuffix} • {firmInfo.motto}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
          <p className="text-slate-300 text-base sm:text-lg">
            Have a question regarding your ITR filing, GST return, audit, or business loan CMA data? Reach out to us via phone, WhatsApp, or email.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Phone, WhatsApp & Email (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Partner Direct Contact Lines */}
            <div className="bg-navy-950 rounded-2xl p-6 sm:p-7 border border-navy-800 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-wider block">
                    Firm Owners & Partners
                  </span>
                  <span className="text-xs text-slate-400">
                    Direct contact lines for tax & compliance advisory
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {firmLeadership.map((partner, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-navy-900/90 border border-navy-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:border-gold-500/40 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{partner.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 font-semibold uppercase tracking-wider">
                          {partner.role}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{partner.specialization}</div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`tel:${partner.cleanPhone}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-950 hover:bg-gold-500 hover:text-navy-950 text-gold-400 font-mono text-xs font-bold border border-gold-500/30 transition-all shadow-sm"
                        title={`Call ${partner.name}`}
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{partner.phone}</span>
                      </a>
                      <a
                        href={`https://wa.me/${partner.cleanPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${partner.name}, I would like to consult on tax and financial services.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 transition-all"
                        title={`WhatsApp ${partner.name}`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email & Instagram Card */}
            <div className="bg-navy-950 rounded-2xl p-6 sm:p-7 border border-navy-800 shadow-xl space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block">
                    Official Email
                  </span>
                  <a 
                    href={mailtoDraftUrl}
                    className="text-sm sm:text-base font-bold font-mono text-white hover:text-gold-400 truncate block"
                    title="Open default mail app with draft template"
                  >
                    {firmInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={gmailDraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-navy-800 hover:bg-navy-700 text-white font-bold text-xs border border-navy-700 transition-all"
                  title="Open Gmail with a pre-filled draft template"
                >
                  <Mail className="w-3.5 h-3.5 text-gold-400" />
                  <span>Send Email (Draft)</span>
                </a>

                <button
                  onClick={copyEmail}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-slate-300 font-medium text-xs border border-navy-700 transition-all"
                  title="Copy email to clipboard"
                >
                  {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              {/* Instagram link */}
              <div className="pt-3 border-t border-navy-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Instagram className="w-4 h-4 text-pink-400" />
                  Instagram
                </span>
                <a 
                  href={firmInfo.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs font-mono font-bold text-gold-400 hover:text-gold-300"
                >
                  {firmInfo.instagram}
                </a>
              </div>
            </div>

            {/* Office Location & Timings */}
            <div className="bg-navy-950 rounded-2xl p-6 border border-navy-800 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white block font-heading text-sm mb-0.5">Office Location:</strong>
                  {firmInfo.address.city}, {firmInfo.address.state} - {firmInfo.address.pincode}, {firmInfo.address.country}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-navy-800 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>{firmInfo.workingHours}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Send Email / Inquire Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-navy-950 rounded-3xl p-6 sm:p-10 border border-navy-800 shadow-2xl relative">
              
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-navy-800">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                    Send Direct Inquiry to {firmInfo.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill in your query to immediately generate and send an email to our team.
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-navy-900 border border-gold-500/40 flex items-center justify-center text-gold-400 hidden sm:flex">
                  <Send className="w-4 h-4" />
                </div>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white text-sm block">Inquiry Submitted Successfully!</strong>
                    Thank you for contacting {firmInfo.name}. Our advisory team has received your message and will reach out shortly.
                  </div>
                </div>
              )}

              {submitError && (
                <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs">
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Satyam Bugdane"
                      className="w-full px-4 py-3 bg-navy-900/90 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Contact Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98000 00000"
                      className="w-full px-4 py-3 bg-navy-900/90 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. yourname@gmail.com"
                      className="w-full px-4 py-3 bg-navy-900/90 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-900/90 border border-navy-700 rounded-xl text-white text-sm focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none"
                    >
                      <option value="Audit & Assurance (Statutory, Tax, Internal, Stock Audit)">Audit & Assurance</option>
                      <option value="Direct Tax & ITR Filing (Individual, Firm, Company)">Direct Tax & ITR Filing</option>
                      <option value="Indirect Tax & GST Returns, ITC Reconciliation">Indirect Tax & GST</option>
                      <option value="Accounting & Bookkeeping (Tally, BRS, P&L, Payroll)">Accounting & Bookkeeping</option>
                      <option value="Registrations (PAN/TAN, MSME Udyam, Shop Act, FSSAI, PF/ESI)">Registrations & Compliance</option>
                      <option value="Advisory (Business Structuring, Project Reports, CMA Data)">Advisory & Loan CMA Reports</option>
                      <option value="Articleship & Student Training Desk">Articleship & Student Training</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Your Requirements / Specific Query
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your requirements or tax questions..."
                    className="w-full px-4 py-3 bg-navy-900/90 border border-navy-700 rounded-xl text-white placeholder-slate-500 text-sm focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 disabled:opacity-60 disabled:cursor-not-allowed text-navy-950 font-bold text-sm sm:text-base shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Submitting Inquiry...' : `Submit Inquiry to ${firmInfo.name}`}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 text-center">
                  Professional & Confidential. Your details are never shared with third parties.
                </p>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
