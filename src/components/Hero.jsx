import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ onShopClick }) => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden bg-cream">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 md:gap-24">
        {/* Left: Image Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full md:w-1/2 relative h-[500px] md:h-[750px] overflow-hidden rounded-sm shadow-2xl"
        >
          <img 
            src="/assets/hero-banner.png" 
            alt="Darin Frisör Editorial" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
          />
          <div className="absolute inset-0 bg-charcoal/5 pointer-events-none"></div>
        </motion.div>

        {/* Right: Copy */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full md:w-1/2 space-y-10"
        >
          <div className="space-y-6">
            <h3 className="uppercase tracking-[0.4em] text-gold text-sm font-semibold">Exklusiv Salong</h3>
            <h1 className="text-6xl md:text-8xl leading-[1.1] text-charcoal">
              UPPLEV <br />
              <span className="italic font-normal">Konsten att</span> <br />
              Skapa Hår
            </h1>
            <p className="text-xl text-taupe max-w-md leading-relaxed font-sans font-light">
              En exklusiv salong i hjärtat av Sverige — där varje klippning, färg och förlängning är ett konstverk.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <button 
              onClick={onShopClick}
              className="btn-primary"
            >
              Boka Tid
            </button>
            <button 
              className="px-10 py-4 border border-beige rounded-full text-charcoal uppercase tracking-widest text-xs hover:border-gold transition-all duration-300"
            >
              Våra Tjänster
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
