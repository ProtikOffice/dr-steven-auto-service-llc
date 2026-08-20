import React, { useState, useEffect, useCallback } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, ExternalLink } from 'lucide-react';
import { GALLERY_IMAGES, GalleryImage } from '../data/businessData';

export const PhotoGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'All',
    'Engine & Diagnostics',
    'Brakes & Suspension',
    'Electrical & AC',
    'Shop & Equipment',
  ];

  const filteredImages = selectedCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => ((prev! + 1) % filteredImages.length));
  }, [lightboxIndex, filteredImages.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! === 0 ? filteredImages.length - 1 : prev! - 1));
  }, [lightboxIndex, filteredImages.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, showNext, showPrev]);

  // Touch swipe support for mobile lightbox
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 50) showNext();
    if (diff < -50) showPrev();
    setTouchStartX(null);
  };

  const currentLightboxImage: GalleryImage | undefined =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : undefined;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#05070a] border-b border-gray-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black uppercase tracking-widest mb-4">
            <Camera className="w-3.5 h-3.5 text-red-500 mr-1" />
            Verified Shop Photos
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-heading mb-4">
            Shop & Repair Gallery
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Authentic photos of our repair bays, diagnostic tools, and automotive services at Dr Steven Auto Service LLC in Kissimmee.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-md shadow-red-950/60'
                  : 'bg-[#0a0c12] text-gray-400 hover:text-white hover:bg-gray-900 border border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => openLightbox(index)}
              className="group relative rounded-xl overflow-hidden bg-[#0a0c12] border border-gray-800 hover:border-red-600/50 shadow-xl cursor-pointer transition-all duration-300 aspect-[4/3]"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <div className="flex justify-end">
                  <span className="p-2 rounded-lg bg-black/70 backdrop-blur-md text-white border border-gray-700 shadow">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-widest mb-1.5">
                    {image.category}
                  </span>
                  <h3 className="text-white font-bold text-sm sm:text-base leading-tight">
                    {image.title}
                  </h3>
                </div>
              </div>

              {/* Mobile always-visible bottom banner */}
              <div className="sm:hidden absolute bottom-0 left-0 right-0 p-2.5 bg-black/80 backdrop-blur-sm border-t border-gray-800">
                <p className="text-xs font-bold text-white truncate">{image.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Summary & Count */}
        <div className="mt-8 text-center text-xs text-gray-500 uppercase tracking-wider font-semibold">
          Showing {filteredImages.length} of {GALLERY_IMAGES.length} shop photos • Click any image to view in high resolution
        </div>
      </div>

      {/* Lightbox Modal */}
      {currentLightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 select-none animate-in fade-in duration-200"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div
            className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-bold text-gray-400">
                Photo {(lightboxIndex ?? 0) + 1} of {filteredImages.length}
              </span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider">
                {currentLightboxImage.category}
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <a
                href={currentLightboxImage.originalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white transition-colors border border-gray-800"
                title="View original on Google Maps"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
              <button
                onClick={closeLightbox}
                className="p-2 rounded-lg bg-gray-900 hover:bg-red-600 text-white transition-colors cursor-pointer border border-gray-800"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gray-900/80 hover:bg-red-600 text-white border border-gray-800 transition-all z-50 cursor-pointer shadow-xl"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gray-900/80 hover:bg-red-600 text-white border border-gray-800 transition-all z-50 cursor-pointer shadow-xl"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Image Container */}
          <div
            className="relative max-w-5xl max-h-[80vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentLightboxImage.url}
              alt={currentLightboxImage.alt}
              className="max-w-full max-h-[75vh] object-contain rounded-xl border border-gray-800 shadow-2xl"
              referrerPolicy="no-referrer"
            />
            
            {/* Caption underneath */}
            <div className="mt-3 text-center">
              <h4 className="text-white font-black uppercase text-base sm:text-lg">
                {currentLightboxImage.title}
              </h4>
              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">
                {currentLightboxImage.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

