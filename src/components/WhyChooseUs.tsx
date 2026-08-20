import React from 'react';
import {
  Award,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Check,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/businessData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-5 h-5 text-red-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-red-500" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-red-500" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-red-500" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5 text-red-500" />;
      case 'MessageSquare':
      default:
        return <MessageSquare className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#05070a] border-b border-gray-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-4">
            <Check className="w-3.5 h-3.5 text-red-500 mr-1" />
            Our Quality Standards
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading mb-4">
            Why Drivers Choose Us
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            We are dedicated to straightforward auto repair, trustworthy service, and keeping your vehicle running safely on Kissimmee roads.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              className="p-7 rounded-xl bg-[#0a0c12] border border-gray-800 hover:border-red-600/50 hover:bg-[#0e111a] transition-all duration-300 shadow-xl group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 group-hover:bg-red-600 group-hover:text-white transition-all">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-600 uppercase tracking-widest">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-base font-black uppercase tracking-wider text-white group-hover:text-red-400 transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

