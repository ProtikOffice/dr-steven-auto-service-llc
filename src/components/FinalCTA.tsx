import React from 'react';
import { Phone, MessageSquare, Navigation, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, GALLERY_IMAGES } from '../data/businessData';

export const FinalCTA: React.FC = () => {
  // Use image 2 (Hydraulic Lift Inspection in shop)
  const bgImage = GALLERY_IMAGES[1];

  return (
    <section className="relative py-24 md:py-32 bg-[#05070a] overflow-hidden text-white border-b border-gray-800">
      {/* Background Image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage.url}
          alt={bgImage.alt}
          className="w-full h-full object-cover object-center filter brightness-25 contrast-125"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/80 to-[#05070a]" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#05070a]/70 to-[#05070a]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-6">
          <ShieldCheck className="w-3.5 h-3.5 mr-1" />
          Dr Steven Auto Service LLC • Kissimmee FL
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter uppercase font-heading mb-6 leading-tight">
          Keep Your Vehicle Running Right.
        </h2>

        <p className="text-gray-300 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          When your vehicle needs maintenance, diagnostic troubleshooting, or urgent repairs, contact <span className="text-white font-bold">Dr Steven Auto Service LLC</span> in Kissimmee, Florida.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            id="final-call-btn"
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-red-950/60 transition-all duration-200 hover:-translate-y-0.5 red-glow"
          >
            <Phone className="w-4 h-4 mr-2" />
            Call Now
          </a>

          <a
            id="final-whatsapp-btn"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#25D366] hover:opacity-90 text-white font-black text-xs uppercase tracking-wider shadow-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            WhatsApp Us
          </a>

          <a
            id="final-directions-btn"
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-black hover:bg-gray-200 font-black text-xs uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5"
          >
            <Navigation className="w-4 h-4 mr-2 text-black" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
};

