import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-charcoal text-cream py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          {/* Logo & About */}
          <div className="space-y-8">
            <h2 className="text-3xl font-serif tracking-tighter uppercase font-bold">Darin Frisör</h2>
            <p className="text-taupe text-sm leading-relaxed max-w-xs">
              En fristad där stil möter lugn. Vi förvandlar ditt hår till ett konstverk med passion och precision.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h3 className="uppercase tracking-[0.3em] text-xs font-semibold text-gold">Kontakt</h3>
            <div className="space-y-4 text-sm text-cream/70">
              <p>Vasagatan 1, Stockholm</p>
              <p>info@dharinfrisor.se</p>
              <p>+46 08 123 45 67</p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-8">
            <h3 className="uppercase tracking-[0.3em] text-xs font-semibold text-gold">Öppettider</h3>
            <div className="space-y-4 text-sm text-cream/70">
              <p>Mån–Fre: 10:00–19:00</p>
              <p>Lör: 10:00–16:00</p>
              <p>Sön: Stängt</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-12 border-t border-white/5 text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase opacity-40">
            &copy; {new Date().getFullYear()} DARINFRISOR.SE • ALLA RÄTTIGHETER FÖRBEHÅLLNA
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
