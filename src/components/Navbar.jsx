import React from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ onBookingClick }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-beige">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-charcoal"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Nav Items - Left */}
          <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase font-medium">
            <a href="#" className="hover:text-gold transition-colors">Hem</a>
            <a href="#services" className="hover:text-gold transition-colors">Våra Tjänster</a>
            <a href="#about" className="hover:text-gold transition-colors">Om Oss</a>
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-2xl md:text-3xl font-serif tracking-tighter uppercase font-bold text-charcoal">
              Darin Frisör
            </h1>
          </div>

          {/* Nav Items - Right */}
          <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase font-medium">
             <a href="#contact" className="hover:text-gold transition-colors">Kontakt</a>
             <button 
               onClick={onBookingClick}
               className="bg-charcoal text-cream px-6 py-2.5 rounded-full hover:bg-gold transition-colors"
             >
               Boka Tid
             </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-beige flex flex-col space-y-4 text-sm tracking-widest uppercase font-medium">
            <a href="#" className="py-2" onClick={() => setIsOpen(false)}>Hem</a>
            <a href="#services" className="py-2" onClick={() => setIsOpen(false)}>Våra Tjänster</a>
            <a href="#about" className="py-2" onClick={() => setIsOpen(false)}>Om Oss</a>
            <a href="#contact" className="py-2" onClick={() => setIsOpen(false)}>Kontakt</a>
            <button 
              onClick={() => { onBookingClick(); setIsOpen(false); }} 
              className="text-left py-2 text-gold font-bold"
            >
              Boka Tid
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
