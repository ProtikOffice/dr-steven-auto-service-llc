import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickActionBar } from './components/QuickActionBar';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ServiceProcess } from './components/ServiceProcess';
import { PhotoGallery } from './components/PhotoGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationAndHours } from './components/LocationAndHours';
import { RequestServiceForm } from './components/RequestServiceForm';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  const handleOpenBooking = () => {
    setIsBookingModalOpen(true);
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    // Scroll to contact form smoothly and prefill
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsBookingModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-white selection:bg-red-600 selection:text-white flex flex-col font-sans">
      {/* Sticky Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* 2. Quick Action Bar */}
        <QuickActionBar />

        {/* 3. About Section */}
        <AboutSection onOpenBooking={handleOpenBooking} />

        {/* 4. Services Section */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 5. Why Choose Us */}
        <WhyChooseUs />

        {/* 6. Service Process */}
        <ServiceProcess />

        {/* 7. Photo Gallery */}
        <PhotoGallery />

        {/* 8. Genuine Customer Reviews */}
        <ReviewsSection />

        {/* 9. Location & Dynamic Business Hours */}
        <LocationAndHours />

        {/* 10. Request Service / Contact Form */}
        <RequestServiceForm initialService={selectedService} />

        {/* 11. Final CTA */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer onSelectService={handleSelectService} />

      {/* Floating Mobile Bottom Action Bar */}
      <MobileActionBar onOpenBooking={handleOpenBooking} />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultService={selectedService}
      />
    </div>
  );
}
