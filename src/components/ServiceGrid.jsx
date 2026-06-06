import React from 'react';
import { motion } from 'framer-motion';

const ServiceGrid = ({ onBookingClick }) => {
  const tiles = [
    {
      title: "STUDIO & PRODUKTER",
      subtitle: "Handplockat urval för ditt hår",
      image: "/assets/studio-interior.png",
      link: "#"
    },
    {
      title: "BOKA DIN NÄSTA KLIPPNING",
      subtitle: "Precision och passion",
      image: "/assets/service-cut.png",
      action: onBookingClick
    },
    {
      title: "EXKLUSIVA HÅRFÖRLÄNGNINGAR",
      subtitle: "Sömlös volym och längd",
      image: "/assets/service-extensions.png",
      link: "#"
    }
  ];

  return (
    <section id="services" className="py-32 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-4">
          <h3 className="uppercase tracking-[0.3em] text-gold text-sm font-semibold">Våra Tjänster</h3>
          <h2 className="text-5xl md:text-6xl font-serif text-charcoal">Skapat för Dig</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {tiles.map((tile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative aspect-[3/4] group cursor-pointer overflow-hidden rounded-sm shadow-xl"
              onClick={tile.action}
            >
              <img 
                src={tile.image} 
                alt={tile.title} 
                className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/20 transition-colors duration-500 flex flex-col items-center justify-center p-8 text-center">
                <h3 className="text-cream text-3xl uppercase tracking-widest font-serif leading-tight mb-2">
                  {tile.title}
                </h3>
                <p className="text-cream/80 text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {tile.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
