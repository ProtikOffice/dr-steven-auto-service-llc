import React from 'react';
import { Star, MessageSquare, ExternalLink, ShieldCheck } from 'lucide-react';
import { GENUINE_REVIEWS, BUSINESS_INFO } from '../data/businessData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-[#080a0f] border-b border-gray-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-4">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 mr-1" />
            Verified Customer Satisfaction
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading mb-4">
            Driver Testimonials
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Real customer reviews highlighting our reliable repairs, honest communication, and friendly service in Kissimmee, Florida.
          </p>

          {/* Rating Summary Bar */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2 rounded-full bg-[#0a0c12] border border-gray-800 shadow-md">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="text-xs font-bold text-white uppercase tracking-wider">5.0 Star Rated Automotive Service</span>
            <span className="text-gray-600 hidden sm:inline">•</span>
            <span className="text-[11px] text-gray-400 font-medium hidden sm:inline">Kissimmee Google Reviews</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-12">
          {GENUINE_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-7 rounded-xl bg-[#0a0c12] border border-gray-800 shadow-xl flex flex-col justify-between hover:border-red-600/40 hover:bg-[#0e111a] transition-all duration-300"
            >
              <div>
                {/* Header with stars and verified badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  <div className="flex items-center text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    Verified Customer
                  </div>
                </div>

                {/* Review text */}
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 italic">
                  "{review.content}"
                </p>
              </div>

              {/* Author and Service Info */}
              <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{review.name}</h4>
                  <p className="text-[11px] text-gray-500 font-mono">{review.timeAgo}</p>
                </div>

                {review.serviceMentioned && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 bg-red-950/30 px-2.5 py-1 rounded-md border border-red-800/40">
                    {review.serviceMentioned}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA: See More Reviews */}
        <div className="text-center">
          <a
            id="see-more-reviews-btn"
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-gray-200 transition-all shadow-md group"
          >
            <span>See More Reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5 ml-2 group-hover:translate-x-0.5 transition-transform text-black" />
          </a>
        </div>
      </div>
    </section>
  );
};

