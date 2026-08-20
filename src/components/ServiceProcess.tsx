import React from 'react';
import { PhoneCall, ClipboardList, Wrench, CheckCheck, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/businessData';

export const ServiceProcess: React.FC = () => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'PhoneCall':
        return <PhoneCall className="w-5 h-5 text-red-500" />;
      case 'ClipboardList':
        return <ClipboardList className="w-5 h-5 text-red-500" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-red-500" />;
      case 'CheckCheck':
      default:
        return <CheckCheck className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#080a0f] border-b border-gray-800 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-4">
            <span>Our Service Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading mb-4">
            Simple. Transparent. Reliable.
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Getting your vehicle serviced at Dr Steven Auto Service LLC is streamlined and completely stress-free.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              className="relative p-6 rounded-xl bg-[#0a0c12] border border-gray-800 shadow-xl flex flex-col justify-between group hover:border-red-600/50 hover:bg-[#0e111a] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 group-hover:bg-red-600 group-hover:text-white transition-all">
                    {getStepIcon(step.iconName)}
                  </div>
                  <span className="text-xl font-black text-gray-700 font-heading group-hover:text-red-500 transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-base font-black uppercase tracking-wider text-white mb-2 group-hover:text-red-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {idx < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 text-gray-700 pointer-events-none">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

