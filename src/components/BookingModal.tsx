import React, { useState } from 'react';
import { X, Calendar, Wrench, User, Phone, Mail, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/businessData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  defaultService = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    make: '',
    model: '',
    year: '',
    service: defaultService || SERVICES[0].title,
    preferredDate: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Please provide a phone number.');
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem('drsteven_service_requests') || '[]');
      existing.push({
        ...formData,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('drsteven_service_requests', JSON.stringify(existing));
    } catch {
      // ignore
    }

    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const text = `Hello Dr Steven Auto Service LLC!
*Online Booking Request:*
• Name: ${formData.fullName || 'Not specified'}
• Phone: ${formData.phone || 'Not specified'}
• Vehicle: ${formData.year} ${formData.make} ${formData.model}
• Service: ${formData.service}
• Preferred Date: ${formData.preferredDate || 'Flexible'}
• Notes: ${formData.message || 'None'}`;

    const url = `https://wa.me/+13213305259?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0a0c12] border border-gray-800 rounded-2xl w-full max-w-xl p-6 sm:p-8 shadow-2xl my-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer border border-white/10"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black uppercase text-white font-heading">
              Service Request Submitted!
            </h3>

            <p className="text-gray-300 text-sm max-w-md mx-auto">
              Thank you, <strong className="text-white">{formData.fullName}</strong>. We will reach out shortly to confirm your booking at our Kissimmee shop.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="px-5 py-2.5 rounded-full bg-[#25D366] hover:opacity-90 text-white text-xs font-bold uppercase tracking-wider transition-all shadow flex items-center justify-center"
              >
                <MessageSquare className="w-4 h-4 mr-1.5" />
                Send Copy to WhatsApp
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold uppercase tracking-wider border border-gray-700 transition-all"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-2">
                <Calendar className="w-3.5 h-3.5 mr-1" />
                Book Auto Service
              </div>
              <h3 className="text-2xl font-black uppercase text-white tracking-tight font-heading">
                Request Service Appointment
              </h3>
              <p className="text-[11px] text-gray-400 mt-1 font-mono">
                Dr Steven Auto Service LLC • 1412 Ridge St, Kissimmee FL
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/50 text-red-300 text-xs flex items-center space-x-2 mb-4">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full bg-[#05070a] border border-gray-800 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none placeholder-gray-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(321) 330-5259"
                      className="w-full bg-[#05070a] border border-gray-800 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none placeholder-gray-600"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Service Required
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title} className="bg-[#05070a] text-white">
                        {s.title}
                      </option>
                    ))}
                    <option value="Other Automotive Service" className="bg-[#05070a] text-white">
                      Other Auto Service / Inspection
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  Vehicle (Year Make Model)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    placeholder="Year"
                    className="bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none placeholder-gray-600"
                  />
                  <input
                    type="text"
                    name="make"
                    value={formData.make}
                    onChange={handleChange}
                    placeholder="Make"
                    className="bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none placeholder-gray-600"
                  />
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    placeholder="Model"
                    className="bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none placeholder-gray-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                  Notes / Symptoms
                </label>
                <textarea
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any details about the issue..."
                  className="w-full bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer red-glow"
                >
                  Confirm Request
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="py-3 px-4 rounded-full bg-[#25D366] hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center"
                >
                  <MessageSquare className="w-4 h-4 mr-1.5" />
                  WhatsApp
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

