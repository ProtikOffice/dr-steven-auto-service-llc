import React from 'react';
import { Check, MapPin, Wrench, Shield, HeartHandshake, PhoneCall, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, GALLERY_IMAGES } from '../data/businessData';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  // Use supplied shop image (image 4 - Service Bay & Tools)
  const aboutImage = GALLERY_IMAGES[3];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#05070a] border-b border-gray-800 text-white relative overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with automotive frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative card frame */}
              <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-[#0a0c12] shadow-2xl shadow-black/80 group">
                <img
                  src={aboutImage.url}
                  alt={aboutImage.alt}
                  className="w-full h-96 lg:h-[460px] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-transparent opacity-80" />
                
                {/* Floating badge inside image */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0a0c12]/95 backdrop-blur-md border border-gray-800 text-sm">
                  <div className="flex items-center space-x-2 text-red-500 font-bold mb-1">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-black uppercase tracking-wider">Kissimmee, Florida</span>
                  </div>
                  <p className="text-xs text-gray-400">
                    1412 Ridge St — Convenient local automotive repair and vehicle maintenance.
                  </p>
                </div>
              </div>

              {/* Decorative accent element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-red-600/40 rounded-tl-2xl pointer-events-none hidden sm:block" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-red-600/40 rounded-br-2xl pointer-events-none hidden sm:block" />
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-7">
            {/* Section Tag */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-4">
              <Wrench className="w-3.5 h-3.5 mr-1" />
              About Our Shop
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading leading-tight mb-6">
              Your Local Auto Repair Partner in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">
                Kissimmee
              </span>
            </h2>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              At <strong className="text-white font-semibold">Dr Steven Auto Service LLC</strong>, we are committed to providing reliable automotive service and honest vehicle care to drivers in Kissimmee and surrounding Central Florida communities.
            </p>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
              Whether you need regular maintenance, precision brake work, computerized engine diagnostics, or mechanical troubleshooting, we focus on professional workmanship, clear recommendations, and customer-first service every step of the way.
            </p>

            {/* Core Values / Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-[#0a0c12] border border-gray-800">
                <div className="p-2 rounded-lg bg-red-600/10 text-red-500 shrink-0 mt-0.5">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-white mb-0.5">Reliable Service</h3>
                  <p className="text-xs text-gray-400">Dependable repairs that prioritize your safety on the road.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-[#0a0c12] border border-gray-800">
                <div className="p-2 rounded-lg bg-red-600/10 text-red-500 shrink-0 mt-0.5">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-white mb-0.5">Professional Workmanship</h3>
                  <p className="text-xs text-gray-400">Careful attention to vehicle mechanics and proper procedures.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-[#0a0c12] border border-gray-800">
                <div className="p-2 rounded-lg bg-red-600/10 text-red-500 shrink-0 mt-0.5">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-white mb-0.5">Honest Communication</h3>
                  <p className="text-xs text-gray-400">Straightforward explanations without confusing terminology.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-[#0a0c12] border border-gray-800">
                <div className="p-2 rounded-lg bg-red-600/10 text-red-500 shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-white mb-0.5">Kissimmee Location</h3>
                  <p className="text-xs text-gray-400">Conveniently located on Ridge Street with easy access.</p>
                </div>
              </div>
            </div>

            {/* CTA Button and Phone */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="about-book-btn"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-black uppercase tracking-widest text-white bg-red-600 hover:bg-red-500 rounded-lg transition-all shadow-xl shadow-red-600/30 cursor-pointer red-glow"
              >
                Schedule Appointment
              </button>

              <a
                id="about-call-link"
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center px-5 py-3.5 rounded-lg bg-[#0a0c12] border border-gray-800 hover:border-gray-700 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors"
              >
                <PhoneCall className="w-4 h-4 mr-2 text-red-500" />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

