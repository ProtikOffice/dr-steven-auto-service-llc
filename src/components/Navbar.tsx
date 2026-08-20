import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, Clock, MapPin, Calendar } from 'lucide-react';
import { BUSINESS_INFO, getBusinessStatus } from '../data/businessData';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState(getBusinessStatus());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Refresh status every 60 seconds
    const interval = setInterval(() => {
      setStatus(getBusinessStatus());
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Hours & Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0c12]/95 backdrop-blur-md border-b border-gray-800 shadow-xl shadow-black/60 py-3'
          : 'bg-gradient-to-b from-[#0a0c12]/95 via-[#0a0c12]/80 to-transparent py-4 border-b border-gray-800/40'
      }`}
    >
      {/* Top micro bar for live status */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2.5 hidden md:flex items-center justify-between text-xs text-gray-400 border-b border-gray-800/80 pb-2">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-gray-300 font-medium">
            <MapPin className="w-3.5 h-3.5 text-red-600 mr-1.5 shrink-0" />
            1412 Ridge St, Kissimmee, FL 34744
          </span>
          <span className="text-gray-700">•</span>
          <span className="flex items-center font-mono text-[11px] text-gray-400">
            <Clock className="w-3.5 h-3.5 text-gray-500 mr-1.5 shrink-0" />
            MON–FRI: 8:30 AM–6:00 PM | SAT: 9:00 AM–3:00 PM
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <div className={`inline-flex items-center space-x-2 px-3 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-widest ${
            status.isOpen
              ? 'bg-green-500/10 border-green-500/30 text-green-500'
              : 'bg-red-500/10 border-red-500/30 text-red-400'
          }`}>
            <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            <span>{status.statusText} — {status.nextChange}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            href="#home"
            id="nav-logo"
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white shadow-lg shadow-red-950/60 group-hover:scale-105 transition-transform duration-200 border border-red-500/40 shrink-0">
              <span className="font-black text-lg tracking-wider font-heading">DS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-black tracking-tighter text-white uppercase leading-none group-hover:text-red-400 transition-colors">
                Dr Steven <span className="text-red-600">Auto Service</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold mt-0.5">
                Professional Automotive Excellence
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Action Buttons with Immersive UI Pill styling */}
          <div className="hidden sm:flex items-center space-x-2.5">
            <a
              id="header-call-btn"
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center px-4 py-2 bg-white text-black text-xs font-bold rounded-full uppercase tracking-wider transition-all hover:bg-gray-200 shadow-md active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-black" />
              <span>Call Now</span>
            </a>

            <a
              id="header-whatsapp-btn"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 bg-[#25D366] text-white text-xs font-bold rounded-full uppercase tracking-wider transition-all hover:opacity-90 shadow-md active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
              <span>WhatsApp</span>
            </a>

            <button
              id="header-book-btn"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 rounded-full transition-all shadow-md shadow-red-600/30 active:scale-95 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Book Service
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center space-x-2 sm:hidden">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="p-2 rounded-full bg-white text-black shadow-md"
              aria-label="Call Dr Steven Auto Service"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#25D366] text-white shadow-md"
              aria-label="WhatsApp Dr Steven Auto Service"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="sm:hidden bg-[#0a0c12] border-b border-gray-800 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-2xl animate-in slide-in-from-top duration-200"
        >
          {/* Mobile Live Status Banner */}
          <div className={`px-3 py-2 rounded-lg border text-xs font-bold uppercase tracking-wider flex items-center justify-between ${
            status.isOpen
              ? 'bg-green-500/10 border-green-500/30 text-green-500'
              : 'bg-red-500/10 border-red-500/30 text-red-400'
          }`}>
            <span className="flex items-center">
              <span className={`w-2 h-2 rounded-full mr-2 ${status.isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              {status.statusText}
            </span>
            <span className="text-[10px] font-mono text-gray-400">{status.nextChange}</span>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-bold uppercase tracking-wider text-gray-300 hover:bg-white/5 hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-800 grid grid-cols-2 gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-black shadow-md"
            >
              <Phone className="w-4 h-4 mr-1.5" />
              Call Now
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#25D366] text-white shadow-md"
            >
              <MessageSquare className="w-4 h-4 mr-1.5" />
              WhatsApp
            </a>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full mt-2 py-3 rounded-lg text-xs font-black uppercase tracking-widest bg-red-600 hover:bg-red-500 text-white text-center shadow-lg shadow-red-600/30 cursor-pointer"
          >
            Book a Service Online
          </button>
        </div>
      )}
    </header>
  );
};

