import React, { useState, useEffect } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Navigation, CheckCircle2, Shield } from 'lucide-react';
import { BUSINESS_INFO, BUSINESS_HOURS, getBusinessStatus } from '../data/businessData';

export const LocationAndHours: React.FC = () => {
  const [status, setStatus] = useState(getBusinessStatus());
  const [currentDayIndex, setCurrentDayIndex] = useState<number>(new Date().getDay());

  useEffect(() => {
    const update = () => {
      setStatus(getBusinessStatus());
      setCurrentDayIndex(new Date().getDay());
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="location" className="py-20 md:py-28 bg-[#05070a] border-b border-gray-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-4">
            <MapPin className="w-3.5 h-3.5 text-red-500 mr-1" />
            Kissimmee Service Facility
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading mb-4">
            Location & Business Hours
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Located conveniently on Ridge Street in Kissimmee, Florida with easy parking, direct bay access, and fast turnaround.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-12">
          {/* Left Column: Business Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            {/* Location Card */}
            <div className="p-7 rounded-xl bg-[#0a0c12] border border-gray-800 shadow-xl relative overflow-hidden">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-red-500 block mb-1">
                    Auto Repair & Automotive Service
                  </span>
                  <h3 className="text-2xl font-black uppercase text-white font-heading">
                    {BUSINESS_INFO.name}
                  </h3>
                </div>
                <div className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider shrink-0 ${status.badgeClass}`}>
                  {status.statusText}
                </div>
              </div>

              {/* Address details */}
              <div className="space-y-3 py-3 border-y border-gray-800/80 text-sm text-gray-300">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-red-500 mr-3 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold text-xs uppercase tracking-wider">Address</strong>
                    <span className="text-sm">{BUSINESS_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-red-500 mr-3 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold text-xs uppercase tracking-wider">Phone</strong>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="text-gray-300 hover:text-red-400 transition-colors font-mono text-sm"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                <a
                  id="loc-directions-btn"
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-4 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase tracking-wider shadow-md shadow-red-950/50 transition-all text-center"
                >
                  <Navigation className="w-3.5 h-3.5 mr-1.5" />
                  Directions
                </a>

                <a
                  id="loc-call-btn"
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="flex items-center justify-center px-4 py-3 rounded-full bg-white text-black hover:bg-gray-200 text-xs font-black uppercase tracking-wider transition-all text-center"
                >
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-black" />
                  Call Now
                </a>

                <a
                  id="loc-whatsapp-btn"
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-4 py-3 rounded-full bg-[#25D366] hover:opacity-90 text-white text-xs font-black uppercase tracking-wider transition-all text-center"
                >
                  <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="p-7 rounded-xl bg-[#0a0c12] border border-gray-800 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-lg bg-red-600/10 text-red-500 border border-red-600/20">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-wider text-white font-heading">
                    Business Hours
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Eastern Time (ET)</span>
              </div>

              {/* Hours Table with Auto-Highlight for Today */}
              <div className="space-y-1.5 text-xs sm:text-sm">
                {BUSINESS_HOURS.map((item) => {
                  const isToday = item.dayIndex === currentDayIndex;
                  return (
                    <div
                      key={item.day}
                      className={`flex items-center justify-between py-2 px-3 rounded-lg transition-colors ${
                        isToday
                          ? 'bg-red-600/15 border border-red-600/40 font-bold text-white shadow-sm'
                          : 'text-gray-400 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {isToday && (
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        )}
                        <span className={isToday ? 'text-white font-bold uppercase' : 'text-gray-300'}>{item.day}</span>
                        {isToday && (
                          <span className="text-[9px] font-black uppercase tracking-widest text-red-400 bg-red-950/60 px-1.5 py-0.5 rounded border border-red-800/40">
                            Today
                          </span>
                        )}
                      </div>

                      <div className="text-right">
                        {item.isClosed ? (
                          <span className="text-red-400 font-bold uppercase tracking-wider text-xs">Closed</span>
                        ) : (
                          <span className={isToday ? 'text-white font-mono font-bold' : 'text-gray-300 font-mono text-xs'}>
                            {item.openTime} – {item.closeTime}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Footer Status Note */}
              <div className="mt-4 pt-3 border-t border-gray-800 flex items-center justify-between text-xs">
                <span className="text-gray-400 font-semibold uppercase text-[10px] tracking-wider">Current Status:</span>
                <span className="font-bold text-white text-xs">
                  {status.statusText} • {status.nextChange}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Embedded Map */}
          <div className="lg:col-span-6 h-full">
            <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#0a0c12] shadow-2xl h-full flex flex-col min-h-[460px] lg:min-h-[580px]">
              <div className="p-4 bg-[#0a0c12] border-b border-gray-800 flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center space-x-2 font-medium">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span>1412 Ridge St, Kissimmee, FL 34744</span>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-400 font-black uppercase text-[10px] tracking-wider hover:underline"
                >
                  Open Map &rarr;
                </a>
              </div>

              {/* Google Maps Embed iframe */}
              <div className="relative flex-1 w-full min-h-[380px]">
                <iframe
                  title="Dr Steven Auto Service LLC Map Location"
                  src="https://maps.google.com/maps?q=1412+Ridge+St,+Kissimmee,+FL+34744&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 absolute inset-0 filter invert-[0.9] hue-rotate-180 contrast-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="p-3 bg-[#05070a] text-center text-xs text-gray-400 border-t border-gray-800 font-medium">
                Dr Steven Auto Service LLC — Convenient parking and customer drop-off available.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

