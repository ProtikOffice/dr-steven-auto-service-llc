import React from 'react';
import {
  Wrench,
  Droplet,
  ShieldAlert,
  Cpu,
  Wind,
  Cog,
  BatteryCharging,
  Car,
  Flame,
  Activity,
  ArrowRight,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { SERVICES, BUSINESS_INFO, ServiceItem } from '../data/businessData';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      case 'Droplet':
        return <Droplet className="w-5 h-5" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'Wind':
        return <Wind className="w-5 h-5" />;
      case 'Cog':
        return <Cog className="w-5 h-5" />;
      case 'BatteryCharging':
        return <BatteryCharging className="w-5 h-5" />;
      case 'Car':
        return <Car className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'Activity':
      default:
        return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#05070a] border-b border-gray-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-4">
            <Wrench className="w-3.5 h-3.5 mr-1" />
            Our Automotive Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading mb-4">
            Complete Auto Care & Repair
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            From routine maintenance to complex mechanical diagnostics, we provide professional auto service in Kissimmee to keep your vehicle operating at peak performance.
          </p>
        </div>

        {/* 10 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-16">
          {SERVICES.map((service: ServiceItem) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group relative bg-[#0a0c12] rounded-xl p-6 border border-gray-800 hover:border-red-600/50 hover:bg-[#0e111a] transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              {service.popular && (
                <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-red-600/15 border border-red-600/30 text-red-500 text-[9px] font-black uppercase tracking-widest">
                  Featured
                </div>
              )}

              <div>
                <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 text-red-500 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 transition-all duration-300 shadow-md">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-base font-black uppercase tracking-wider text-white mb-2 group-hover:text-red-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="text-xs font-black uppercase tracking-wider text-red-500 hover:text-red-400 flex items-center group-hover:translate-x-1 transition-transform cursor-pointer"
                >
                  <span>Request Service</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </button>

                <a
                  href={`https://wa.me/+13213305259?text=${encodeURIComponent(`Hi Dr Steven Auto Service, I'm interested in: ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-500 hover:text-[#25D366] hover:bg-white/5 transition-colors"
                  title="Ask about this service on WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Service Banner CTA */}
        <div className="relative rounded-2xl overflow-hidden bg-[#0a0c12] border border-gray-800 p-8 sm:p-10 shadow-2xl">
          <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white font-heading mb-2">
                Need Auto Repair Today?
              </h3>
              <p className="text-gray-400 text-sm sm:text-base max-w-xl">
                Have a question about your car or need immediate assistance? Call our shop or reach out on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center px-5 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-gray-200 transition-colors shadow-md"
              >
                <Phone className="w-3.5 h-3.5 mr-2 text-black" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3 rounded-full bg-[#25D366] hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-2" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

