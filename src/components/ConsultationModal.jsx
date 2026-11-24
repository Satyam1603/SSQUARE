import React, { useState } from 'react';
import { 
  X, 
  CalendarCheck, 
  Phone, 
  Mail, 
  User, 
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { firmInfo } from '../data/firmData';

export default function ConsultationModal({ isOpen, onClose, initialService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: initialService || 'Individual ITR Filing & Tax Planning',
    preferredDate: '',
    preferredTime: 'Morning (10:00 AM - 1:00 PM)',
    notes: ''
  });

  const [booked, setBooked] = useState(false);

  React.useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`Consultation Booking: ${formData.service} - ${formData.name}`);
    const body = encodeURIComponent(
      `Dear S SQUARE Advisory Desk,\n\n` +
      `I would like to request an appointment for a consultation:\n\n` +
      `- Client Name: ${formData.name}\n` +
      `- Mobile Number: ${formData.phone}\n` +
      `- Email: ${formData.email}\n` +
      `- Area of Consultation: ${formData.service}\n` +
      `- Preferred Date: ${formData.preferredDate || 'Earliest Available'}\n` +
      `- Preferred Time Window: ${formData.preferredTime}\n` +
      `- Notes / Brief: ${formData.notes || 'N/A'}\n\n` +
      `Please confirm my meeting slot.\n\n` +
      `Best regards,\n${formData.name}`
    );

    window.location.href = `mailto:${firmInfo.consultationEmail}?subject=${subject}&body=${body}`;
    setBooked(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-navy-900 border border-gold-500/40 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative text-white max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-navy-800 hover:bg-navy-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header with S SQUARE Logo */}
        <div className="flex items-center gap-3.5 mb-6">
          <img 
            src={firmInfo.logo} 
            alt="S SQUARE Logo" 
            className="h-12 w-auto object-contain drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]" 
          />
          <div className="flex flex-col justify-center">
            <h3 className="font-heading text-xl font-bold text-white leading-tight">Book Consultation with {firmInfo.name}</h3>
            <p className="text-xs text-gold-400 font-semibold">{firmInfo.titleSuffix} • {firmInfo.motto}</p>
          </div>
        </div>

        {booked ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white">Booking Request Initiated!</h4>
            <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
              Your inquiry has been drafted to <span className="text-gold-400 font-mono">{firmInfo.consultationEmail}</span>. Our desk will contact you at <span className="text-white font-mono">{formData.phone}</span>.
            </p>
            <button
              onClick={() => {
                setBooked(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Full Name"
                  className="w-full pl-9 pr-3 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-gold-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 96234 00000"
                    className="w-full pl-9 pr-3 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-gold-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@gmail.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-gold-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Consultation Service
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-3 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-sm text-white focus:border-gold-400 focus:outline-none"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-3 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-sm text-white focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Preferred Time Slot
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-3 py-2.5 bg-navy-950 border border-navy-700 rounded-xl text-sm text-white focus:border-gold-400 focus:outline-none"
                >
                  <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                  <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                  <option value="Evening (5:00 PM - 7:30 PM)">Evening (5:00 PM - 7:30 PM)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Brief Notes / Specific Challenge (Optional)
              </label>
              <textarea
                rows="2"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Mention notice details, loan report requirements, or tax queries..."
                className="w-full px-3 py-2 bg-navy-950 border border-navy-700 rounded-xl text-sm text-white placeholder-slate-500 focus:border-gold-400 focus:outline-none"
              ></textarea>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-navy-950 font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <span>Confirm & Send Booking Email</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
