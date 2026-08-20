import React from 'react';
import { Phone, MessageSquare, Navigation, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface MobileActionBarProps {
  onOpenBooking: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({ onOpenBooking }) => {
  return (
    <div
      id="mobile-fixed-action-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#05070a]/95 backdrop-blur-xl border-t border-gray-800 px-3 py-2 shadow-2xl shadow-black"
    >
      <div className="grid grid-cols-4 gap-1.5 max-w-lg mx-auto">
        {/* Call Now */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#0a0c12] text-white hover:bg-white/5 border border-gray-800 text-center active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4 text-red-500 mb-0.5" />
          <span className="text-[9px] font-black uppercase tracking-wider">Call</span>
        </a>

        {/* WhatsApp */}
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#25D366] text-white hover:opacity-90 text-center active:scale-95 transition-transform"
        >
          <MessageSquare className="w-4 h-4 mb-0.5" />
          <span className="text-[9px] font-black uppercase tracking-wider">WhatsApp</span>
        </a>

        {/* Directions */}
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#0a0c12] text-white hover:bg-white/5 border border-gray-800 text-center active:scale-95 transition-transform"
        >
          <Navigation className="w-4 h-4 text-white mb-0.5" />
          <span className="text-[9px] font-black uppercase tracking-wider">Map</span>
        </a>

        {/* Book */}
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-red-600 text-white hover:bg-red-500 text-center active:scale-95 transition-transform cursor-pointer"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="text-[9px] font-black uppercase tracking-wider">Book</span>
        </button>
      </div>
    </div>
  );
};

