import React from 'react';
import { Phone, MessageSquare, Calendar, MapPin, Wrench, Shield, Activity, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE, getBusinessStatus } from '../data/businessData';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const status = getBusinessStatus();

  return (
    <section id="home" className="relative pt-24 sm:pt-32 pb-16 md:pb-24 overflow-hidden bg-[#05070a] text-white min-h-[92vh] flex items-center border-b border-gray-800">
      {/* Background Image with immersive dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE.url}
          alt={HERO_IMAGE.alt}
          className="w-full h-full object-cover object-center opacity-25 filter brightness-75 contrast-125 scale-105"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Layered immersive gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0c12] via-[#05070a]/90 to-[#05070a]" />
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(225, 29, 72, 0.20) 0%, transparent 55%)' }} />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 md:py-12">
        <div className="max-w-3xl">
          {/* Immersive live badge */}
          <div className="inline-flex items-center space-x-2.5 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full mb-6 shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              {status.isOpen ? `Open Now — ${status.nextChange}` : status.statusText}
            </span>
            <span className="text-gray-700">•</span>
            <span className="text-gray-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
              Kissimmee, FL
            </span>
          </div>

          {/* Immersive Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-none mb-6 tracking-tighter uppercase font-heading">
            Reliable Auto <br />
            Repair You Can <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-red-400">
              Trust.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mb-8 leading-relaxed font-normal">
            Professional automotive service and repair in Kissimmee, Florida. Keeping your vehicle safe, reliable, and ready for the road with honest workmanship.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10">
            <button
              id="hero-book-btn"
              onClick={onOpenBooking}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-widest text-xs sm:text-sm rounded-lg shadow-2xl shadow-red-600/30 active:scale-95 transition-all flex items-center cursor-pointer red-glow"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book a Service
            </button>

            <a
              id="hero-directions-btn"
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent border border-white/20 hover:border-white/40 text-white font-black uppercase tracking-widest text-xs sm:text-sm rounded-lg hover:bg-white/5 active:scale-95 transition-all flex items-center"
            >
              <MapPin className="w-4 h-4 mr-2 text-red-500" />
              Get Directions
            </a>

            <a
              id="hero-call-btn"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-5 py-3.5 sm:py-4 bg-[#0a0c12] border border-gray-800 hover:border-gray-700 text-white font-bold uppercase tracking-wider text-xs sm:text-sm rounded-lg hover:bg-white/5 transition-all flex items-center"
            >
              <Phone className="w-4 h-4 mr-2 text-white" />
              Call Now
            </a>

            <a
              id="hero-whatsapp-btn"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 sm:py-4 bg-[#25D366]/90 hover:bg-[#25D366] text-white font-bold uppercase tracking-wider text-xs sm:text-sm rounded-lg shadow-md transition-all flex items-center"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
          </div>

          {/* 3 Quick Capability highlights with red icons */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div className="flex flex-col">
              <span className="text-red-600 font-bold mb-1 text-base">🔧</span>
              <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">General Repair</span>
              <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">Everyday maintenance</span>
            </div>
            <div className="flex flex-col">
              <span className="text-red-600 font-bold mb-1 text-base">🛑</span>
              <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">Brake Service</span>
              <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">Safety inspections</span>
            </div>
            <div className="flex flex-col">
              <span className="text-red-600 font-bold mb-1 text-base">🔍</span>
              <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">Diagnostics</span>
              <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">Engine performance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Under Hero Address & Direct Directions Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#08090d]/95 border-t border-gray-800 backdrop-blur-md py-2.5 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center space-x-2">
            <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
            <span className="font-semibold text-gray-300">{BUSINESS_INFO.address}</span>
            <span className="text-gray-700">•</span>
            <span className="text-gray-400">Kissimmee, Florida</span>
          </div>
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-black uppercase tracking-wider text-red-500 hover:text-red-400 flex items-center hover:underline"
          >
            Open in Google Maps &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

