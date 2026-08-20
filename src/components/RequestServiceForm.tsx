import React, { useState } from 'react';
import {
  Wrench,
  Calendar,
  User,
  Phone,
  Mail,
  Car,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/businessData';

interface RequestServiceFormProps {
  initialService?: string;
}

export const RequestServiceForm: React.FC<RequestServiceFormProps> = ({
  initialService = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    make: '',
    model: '',
    year: '',
    service: initialService || SERVICES[0].title,
    preferredDate: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Update if initialService prop changes
  React.useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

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
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Please provide a contact phone number.');
      return;
    }

    // Save locally to simulate durable client submission
    try {
      const existing = JSON.parse(localStorage.getItem('drsteven_service_requests') || '[]');
      existing.push({
        ...formData,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('drsteven_service_requests', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }

    setSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    if (!formData.fullName.trim() && !formData.service) {
      window.open(BUSINESS_INFO.whatsappUrl, '_blank');
      return;
    }

    const text = `Hello Dr Steven Auto Service LLC!
*Service Request Details:*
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
    <section id="contact" className="py-20 md:py-28 bg-[#05070a] border-b border-gray-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct info & context */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest">
              <Calendar className="w-3.5 h-3.5 mr-1" />
              Schedule An Appointment
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading">
              Need Auto Service?
            </h2>

            <p className="text-gray-400 text-base leading-relaxed">
              Fill out the form to request an appointment, or reach out to us directly via phone call or WhatsApp for rapid assistance with your vehicle in Kissimmee.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center p-4 rounded-xl bg-[#0a0c12] border border-gray-800 hover:border-red-600/50 hover:bg-[#0e111a] transition-all shadow-xl group"
              >
                <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 text-red-500 flex items-center justify-center mr-4 group-hover:scale-105 group-hover:bg-red-600 group-hover:text-white transition-all shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-black block">
                    Direct Shop Line
                  </span>
                  <span className="text-base font-black uppercase text-white group-hover:text-red-400 transition-colors font-mono">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-xl bg-[#0a0c12] border border-gray-800 hover:border-[#25D366]/50 hover:bg-[#0e111a] transition-all shadow-xl group"
              >
                <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 text-[#25D366] flex items-center justify-center mr-4 group-hover:scale-105 group-hover:bg-[#25D366] group-hover:text-white transition-all shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-black block">
                    WhatsApp Chat
                  </span>
                  <span className="text-base font-black uppercase text-white group-hover:text-[#25D366] transition-colors font-mono">
                    +1 321-330-5259
                  </span>
                </div>
              </a>
            </div>

            {/* Quick business hours reminder */}
            <div className="p-4 rounded-xl bg-[#0a0c12] border border-gray-800/80 text-xs text-gray-400 flex items-start space-x-3">
              <Clock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block mb-0.5 font-bold uppercase tracking-wider text-[10px]">
                  Working Hours Reminder
                </strong>
                Mon–Fri: 8:30 AM – 6:00 PM • Sat: 9:00 AM – 3:00 PM • Sun: Closed
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Service Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0a0c12] rounded-2xl p-6 sm:p-8 border border-gray-800 shadow-2xl relative">
              {submitted ? (
                <div className="text-center py-10 px-4 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-black uppercase text-white font-heading">
                    Service Request Received!
                  </h3>

                  <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. We have received your request for{' '}
                    <strong className="text-red-400">{formData.service}</strong>. Our team at Dr Steven Auto Service LLC will review your details and contact you shortly.
                  </p>

                  <div className="p-4 rounded-xl bg-white/5 border border-gray-800 max-w-md mx-auto text-left text-xs space-y-1.5 text-gray-300 font-mono">
                    <div><span className="text-gray-500">Vehicle:</span> {formData.year} {formData.make} {formData.model || 'Standard'}</div>
                    <div><span className="text-gray-500">Contact:</span> {formData.phone}</div>
                    {formData.preferredDate && <div><span className="text-gray-500">Requested Date:</span> {formData.preferredDate}</div>}
                  </div>

                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="px-5 py-2.5 rounded-full bg-[#25D366] hover:opacity-90 text-white text-xs font-bold uppercase tracking-wider transition-all shadow flex items-center"
                    >
                      <MessageSquare className="w-4 h-4 mr-1.5" />
                      Send to WhatsApp
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          make: '',
                          model: '',
                          year: '',
                          service: SERVICES[0].title,
                          preferredDate: '',
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold uppercase tracking-wider border border-gray-700 transition-all"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/50 text-red-300 text-xs flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full bg-[#05070a] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(321) 330-5259"
                          className="w-full bg-[#05070a] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email & Preferred Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full bg-[#05070a] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          className="w-full bg-[#05070a] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Details (Make, Model, Year) */}
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                      Vehicle Details
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        type="text"
                        name="make"
                        value={formData.make}
                        onChange={handleChange}
                        placeholder="Make (e.g. Toyota)"
                        className="bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
                      />
                      <input
                        type="text"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        placeholder="Model (e.g. Camry)"
                        className="bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
                      />
                      <input
                        type="text"
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        placeholder="Year (e.g. 2020)"
                        className="bg-[#05070a] border border-gray-800 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  {/* Service Required Dropdown */}
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                      Service Required *
                    </label>
                    <div className="relative">
                      <Wrench className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-[#05070a] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title} className="bg-[#05070a] text-white">
                            {s.title}
                          </option>
                        ))}
                        <option value="Other Automotive Service" className="bg-[#05070a] text-white">
                          Other Automotive Service / Inspection
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                      Symptoms / Notes / Message
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe what your car is doing (e.g. squeaking brakes, check engine light on, vibrating during braking...)"
                      className="w-full bg-[#05070a] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      id="form-submit-btn"
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer red-glow"
                    >
                      <Send className="w-3.5 h-3.5 mr-2" />
                      Request Service
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="inline-flex items-center justify-center px-5 py-3.5 rounded-full bg-[#25D366] hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 mr-2" />
                      Send via WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

