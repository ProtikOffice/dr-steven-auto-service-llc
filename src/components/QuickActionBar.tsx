import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, getBusinessStatus } from '../data/businessData';

export const QuickActionBar: React.FC = () => {
  const status = getBusinessStatus();

  return (
    <section className="relative z-20 bg-[#08090d] border-y border-gray-800 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {/* Item 1: Call Us */}
          <a
            id="action-bar-call"
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="group flex items-center p-4 rounded-xl bg-[#0a0c12] border border-gray-800 hover:border-red-600/60 hover:bg-[#0e111a] transition-all duration-200 shadow-md"
          >
            <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white mr-4 group-hover:scale-105 group-hover:bg-red-600 group-hover:text-white transition-all shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block">
                Call Us Direct
              </span>
              <span className="text-sm font-bold text-white group-hover:text-red-400 transition-colors block truncate font-mono">
                {BUSINESS_INFO.phoneDisplay}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-500 group-hover:translate-x-1 transition-all shrink-0" />
          </a>

          {/* Item 2: WhatsApp */}
          <a
            id="action-bar-whatsapp"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center p-4 rounded-xl bg-[#0a0c12] border border-gray-800 hover:border-[#25D366]/60 hover:bg-[#0e111a] transition-all duration-200 shadow-md"
          >
            <div className="w-12 h-12 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center text-[#25D366] mr-4 group-hover:scale-105 group-hover:bg-[#25D366] group-hover:text-white transition-all shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block">
                WhatsApp Chat
              </span>
              <span className="text-sm font-bold text-white group-hover:text-[#25D366] transition-colors block">
                Instant Message
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-[#25D366] group-hover:translate-x-1 transition-all shrink-0" />
          </a>

          {/* Item 3: Location / Directions */}
          <a
            id="action-bar-directions"
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center p-4 rounded-xl bg-[#0a0c12] border border-gray-800 hover:border-red-600/60 hover:bg-[#0e111a] transition-all duration-200 shadow-md"
          >
            <div className="w-12 h-12 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 mr-4 group-hover:scale-105 group-hover:bg-red-600 group-hover:text-white transition-all shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block">
                Visit Shop
              </span>
              <span className="text-sm font-bold text-white group-hover:text-red-400 transition-colors block truncate">
                Get Directions &rarr;
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-500 group-hover:translate-x-1 transition-all shrink-0" />
          </a>

          {/* Item 4: Hours */}
          <a
            id="action-bar-hours"
            href="#location"
            className="group flex items-center p-4 rounded-xl bg-[#0a0c12] border border-gray-800 hover:border-gray-700 hover:bg-[#0e111a] transition-all duration-200 shadow-md"
          >
            <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 mr-4 group-hover:scale-105 transition-all shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-1.5 mb-0.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                  Shop Hours
                </span>
                <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                  status.isOpen ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {status.statusText}
                </span>
              </div>
              <div className="text-[11px] font-mono text-gray-300">
                <span>Mon–Fri: 8:30 AM–6 PM</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

