import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceGrid from './components/ServiceGrid';
import BookingEngine from './components/BookingEngine';
import Promotion from './components/Promotion';
import Footer from './components/Footer';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => {
    setIsBookingOpen(true);
    // Smooth scroll to booking or just open modal
    document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cream selection:bg-taupe/20">
      <Navbar onBookingClick={openBooking} />
      <main>
        <Hero onShopClick={openBooking} />
        <ServiceGrid onBookingClick={openBooking} />
        <div id="booking-section" className="py-20 bg-beige">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl text-center mb-12">Boka Tid</h2>
            <BookingEngine isOpenInitially={isBookingOpen} />
          </div>
        </div>
        <Promotion onBookingClick={openBooking} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
