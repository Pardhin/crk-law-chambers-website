import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Clock, X } from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/siteData';

export function Modal({ isOpen, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] sm:max-h-[88vh] overflow-y-auto bg-[#0D0D0D] border border-white/15 rounded-2xl p-5 sm:p-9 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full border border-white/15 hover:border-[#DCA04F] text-[#B0B0B0] hover:text-[#DCA04F] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {subtitle && (
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#DCA04F] mb-2">
            {subtitle}
          </p>
        )}
        <h3
          id="modal-title"
          className="font-display font-bold uppercase text-xl sm:text-2xl tracking-[-0.01em] text-[#F5F5F5] pr-10"
        >
          {title}
        </h3>

        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export function ConsultationForm({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    practiceArea: PRACTICE_AREAS[0].title,
    summary: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-6 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 text-[#DCA04F] mx-auto" strokeWidth={1.5} />
        <h4 className="font-display uppercase text-lg text-[#F5F5F5]">
          Consultation Inquiry Recorded
        </h4>
        <p className="text-xs sm:text-sm text-[#9A9A9A] max-w-md mx-auto leading-relaxed">
          Thank you, {formData.name || 'Client'}. Please connect this form to your chambers
          intake email or scheduling endpoint, or contact {FIRM_INFO.firmName} directly using the
          chambers details.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 px-6 py-2.5 bg-[#DCA04F] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#e7b269] transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.18em] text-[#888888] mb-2">
            Full Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className="w-full bg-[#141414] border border-white/10 focus:border-[#DCA04F] px-3.5 py-2.5 text-sm text-[#F5F5F5] outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-[0.18em] text-[#888888] mb-2">
            Phone or Email
          </label>
          <input
            type="text"
            required
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            placeholder="+91 ... or email"
            className="w-full bg-[#141414] border border-white/10 focus:border-[#DCA04F] px-3.5 py-2.5 text-sm text-[#F5F5F5] outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-[0.18em] text-[#888888] mb-2">
          Practice Area
        </label>
        <select
          value={formData.practiceArea}
          onChange={(e) => setFormData({ ...formData, practiceArea: e.target.value })}
          className="w-full bg-[#141414] border border-white/10 focus:border-[#DCA04F] px-3.5 py-2.5 text-sm text-[#F5F5F5] outline-none transition-colors"
        >
          {PRACTICE_AREAS.map((area) => (
            <option key={area.number} value={area.title}>
              {area.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-[0.18em] text-[#888888] mb-2">
          Brief Matter Overview
        </label>
        <textarea
          rows={4}
          required
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
          placeholder="Provide a brief non-confidential summary of your matter..."
          className="w-full bg-[#141414] border border-white/10 focus:border-[#DCA04F] px-3.5 py-2.5 text-sm text-[#F5F5F5] outline-none transition-colors resize-none"
        />
      </div>

      <p className="text-[11px] text-[#707070] leading-relaxed">
        Note: Submitting this inquiry does not create an advocate-client relationship prior to
        conflict review and confirmation by {FIRM_INFO.firmName}.
      </p>

      <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto px-5 py-2.5 border border-white/15 text-xs uppercase tracking-[0.16em] text-[#B5B5B5] hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-2.5 bg-[#DCA04F] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#e7b269] transition-colors cursor-pointer"
        >
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}

export function ChambersContactDetails({ onSwitchToConsultation }) {
  const { contact } = FIRM_INFO;
  return (
    <div className="space-y-5">
      <p className="text-xs sm:text-sm text-[#9A9A9A] leading-relaxed">
        Direct chambers contact information for {FIRM_INFO.firmName} ({FIRM_INFO.lawyerName}).
        Update these placeholders in <code className="text-[#DCA04F]">src/data/siteData.js</code>.
      </p>

      <div className="divide-y divide-white/[0.08] border border-white/[0.08] bg-[#121212]">
        <div className="p-4 flex items-start gap-3.5">
          <Phone className="w-4 h-4 text-[#DCA04F] mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#777777]">Telephone</p>
            <a
              href={contact.phoneHref}
              className="mt-1 inline-block text-sm text-[#F5F5F5] hover:text-[#DCA04F] transition-colors"
            >
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="p-4 flex items-start gap-3.5">
          <Mail className="w-4 h-4 text-[#DCA04F] mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#777777]">Email</p>
            <p className="mt-1 text-sm text-[#F5F5F5] break-all">{contact.email}</p>
          </div>
        </div>
        <div className="p-4 flex items-start gap-3.5">
          <MapPin className="w-4 h-4 text-[#DCA04F] mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#777777]">Chambers</p>
            <p className="mt-1 text-sm text-[#F5F5F5]">{contact.address}</p>
          </div>
        </div>
        <div className="p-4 flex items-start gap-3.5">
          <Clock className="w-4 h-4 text-[#DCA04F] mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#777777]">Hours</p>
            <p className="mt-1 text-sm text-[#F5F5F5]">{contact.hours}</p>
          </div>
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={onSwitchToConsultation}
          className="w-full sm:w-auto px-6 py-2.5 bg-[#DCA04F] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#e7b269] transition-colors cursor-pointer"
        >
          Request Consultation Form
        </button>
      </div>
    </div>
  );
}
