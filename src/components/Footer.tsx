import React from 'react';
import {
  MapPin,
  Phone,
  MessageSquare,
  Clock,
  ExternalLink,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { BUSINESS_INFO, BUSINESS_HOURS } from '../data/businessData';

interface FooterProps {
  onSelectService: (serviceName: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Photo Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Hours & Location', href: '#location' },
    { name: 'Request Service', href: '#contact' },
  ];

  const serviceLinks = [
    { name: 'Auto Repair & Inspection', serviceName: 'General Auto Repair' },
    { name: 'Oil & Filter Service', serviceName: 'Oil Change & Maintenance' },
    { name: 'Brake Inspection & Pads', serviceName: 'Brake Service' },
    { name: 'Computer Diagnostics', serviceName: 'Engine Diagnostics' },
    { name: 'AC Recharge & Cooling', serviceName: 'AC & Cooling System' },
    { name: 'Battery & Alternator', serviceName: 'Battery & Electrical Service' },
    { name: 'Tune-Up & Maintenance', serviceName: 'Spark Plugs & Engine Service' },
  ];

  return (
    <footer className="bg-[#030407] text-gray-400 border-t border-gray-800 pt-16 pb-24 md:pb-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-gray-800/80">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-red-900/40">
                DS
              </div>
              <div>
                <span className="text-lg font-black uppercase text-white tracking-wider block leading-tight font-heading">
                  Dr Steven Auto Service <span className="text-red-500">LLC</span>
                </span>
                <span className="text-[11px] text-gray-500 font-mono">Kissimmee, Florida</span>
              </div>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Professional automotive repair and routine vehicle maintenance facility located on Ridge Street in Kissimmee, Florida.
            </p>

            <div className="space-y-2 pt-2 text-xs text-gray-300">
              <div className="flex items-start">
                <MapPin className="w-4 h-4 text-red-500 mr-2 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>

              <div className="flex items-center">
                <Phone className="w-4 h-4 text-red-500 mr-2 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-white transition-colors font-mono">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-bold uppercase tracking-wider hover:bg-[#25D366]/30 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                WhatsApp
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-bold uppercase tracking-wider hover:text-white hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                Google Maps
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white text-xs font-black uppercase tracking-widest font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors flex items-center group"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-600 group-hover:text-red-500 mr-1.5 transition-colors" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white text-xs font-black uppercase tracking-widest font-heading">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => onSelectService(item.serviceName)}
                    className="hover:text-red-400 transition-colors flex items-center group text-left cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-600 group-hover:text-red-500 mr-1.5 transition-colors" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Business Hours */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-red-500" />
              <h4 className="text-white text-xs font-black uppercase tracking-widest font-heading">
                Business Hours
              </h4>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-900">
                <span>Mon – Fri:</span>
                <span className="text-white font-mono font-bold">8:30 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-900">
                <span>Saturday:</span>
                <span className="text-white font-mono font-bold">9:00 AM – 3:00 PM</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Sunday:</span>
                <span className="text-red-400 font-bold uppercase tracking-wider">Closed</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-red-400 hover:underline flex items-center font-bold uppercase tracking-wider"
              >
                1412 Ridge St, Kissimmee, FL 34744 &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & local SEO tags */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Dr Steven Auto Service LLC. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-500 text-[11px]">
            <span>Auto Repair Kissimmee FL</span>
            <span>•</span>
            <span>Brake Service</span>
            <span>•</span>
            <span>Engine Diagnostics</span>
            <span>•</span>
            <span>Oil Change</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

