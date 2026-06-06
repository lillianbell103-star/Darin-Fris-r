import React from 'react';

const Promotion = ({ onBookingClick }) => {
  return (
    <section className="container mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row gap-0 min-h-[600px] overflow-hidden rounded-sm shadow-2xl">
        {/* Left: Offer Card */}
        <div className="w-full md:w-1/2 bg-taupe p-12 md:p-20 flex flex-col justify-center text-cream space-y-10">
          <div className="space-y-6">
            <h3 className="uppercase tracking-[0.4em] text-xs font-semibold opacity-80">Begränsat erbjudande</h3>
            <h2 className="text-5xl md:text-6xl leading-tight font-serif italic text-cream">
              HÖSTKAMPANJ! <br />
              Gäller Hela Månaden.
            </h2>
          </div>
          <p className="text-xl md:text-2xl font-light opacity-90 leading-relaxed font-sans">
            25% RABATT PÅ ALLA <br /> TAPE-INS HÅRFÖRLÄNGNINGAR
          </p>
          <div className="pt-4">
            <button 
              onClick={onBookingClick}
              className="px-12 py-5 border border-cream text-cream uppercase tracking-widest text-sm hover:bg-cream hover:text-taupe transition-all duration-500 font-medium"
            >
              Boka Din Tid Nu
            </button>
          </div>
        </div>

        {/* Right: Salon Image */}
        <div className="w-full md:w-1/2 relative overflow-hidden group">
          <img 
            src="/assets/studio-interior.png" 
            alt="Darin Frisör Studio" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-charcoal/20 transition-colors duration-500 group-hover:bg-charcoal/10"></div>
        </div>
      </div>
    </section>
  );
};

export default Promotion;
