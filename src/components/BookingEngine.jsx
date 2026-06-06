import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, ChevronLeft, Calendar as CalendarIcon, Clock, User, Scissors } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const services = [
  { id: 1, name: "Klippning & Styling", price: 650, duration: "45 min", description: "En skräddarsydd klippning formgiven efter just din hårtyp." },
  { id: 2, name: "Färgning & Klippning", price: 1800, duration: "120 min", description: "Professionell färgsättning med tekniker som balayage." },
  { id: 3, name: "Hårförlängning (Tape-in)", price: 3500, duration: "180 min", description: "Exklusiva tape-in-förlängningar i äkta hår." },
];

const stylists = [
  { id: 1, name: "Elena", role: "Master Stylist", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=200" },
  { id: 2, name: "Marcus", role: "Senior Colorist", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200" },
];

const timeSlots = ["10:00", "11:15", "13:00", "14:30", "16:00"];

const BookingEngine = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: null,
    stylist: null,
    date: null,
    time: null,
    customer: { name: '', email: '', phone: '' }
  });

  const getDays = () => {
    const days = [];
    for (let i = 0; i < 5; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const days = getDays();

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const isStepValid = () => {
    if (step === 1) return bookingData.service !== null;
    if (step === 2) return bookingData.stylist !== null;
    if (step === 3) return bookingData.date !== null && bookingData.time !== null;
    if (step === 4) return bookingData.customer.name && bookingData.customer.email && bookingData.customer.phone;
    return true;
  };

  const steps = [
    { title: "Välj Tjänst", desc: "Välj den tjänst som passar dina behov." },
    { title: "Välj Stylist", desc: "Träffa våra erfarna stylister." },
    { title: "Välj Datum & Tid", desc: "Hitta en tid som passar dig." },
    { title: "Dina Uppgifter", desc: "Lämna dina kontaktuppgifter." },
    { title: "Bekräftelse", desc: "Granska din bokning." }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white border border-beige rounded-2xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
      {/* Progress Header */}
      <div className="bg-beige/30 p-6 md:p-10 border-b border-beige">
        <div className="flex justify-between items-center mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all duration-500",
                step > i + 1 ? "bg-gold text-white" : step === i + 1 ? "bg-charcoal text-white" : "bg-beige text-taupe/40"
              )}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span className={cn(
                "hidden md:block text-[10px] uppercase tracking-widest font-medium",
                step === i + 1 ? "text-charcoal" : "text-taupe/40"
              )}>
                {s.title}
              </span>
            </div>
          ))}
        </div>
        <div className="text-center space-y-1">
          <h3 className="text-2xl font-serif text-charcoal">{steps[step-1].title}</h3>
          <p className="text-taupe text-sm">{steps[step-1].desc}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8 md:p-12 flex-1 flex flex-col bg-cream/20">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid gap-4"
            >
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => { setBookingData({ ...bookingData, service }); handleNext(); }}
                  className={cn(
                    "flex items-center justify-between p-6 border rounded-xl transition-all text-left group",
                    bookingData.service?.id === service.id ? "border-charcoal bg-white shadow-lg" : "border-beige bg-white hover:border-gold"
                  )}
                >
                  <div className="space-y-1">
                    <h4 className="font-medium text-lg text-charcoal">{service.name}</h4>
                    <p className="text-taupe/60 text-sm">{service.description}</p>
                    <p className="text-gold text-xs uppercase tracking-widest pt-1">{service.duration}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-2xl text-charcoal">{service.price} kr</p>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {stylists.map((stylist) => (
                <button
                  key={stylist.id}
                  onClick={() => { setBookingData({ ...bookingData, stylist }); handleNext(); }}
                  className={cn(
                    "flex flex-col items-center p-8 border rounded-xl transition-all bg-white group",
                    bookingData.stylist?.id === stylist.id ? "border-charcoal shadow-lg" : "border-beige hover:border-gold"
                  )}
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-beige group-hover:border-gold transition-colors">
                    <img src={stylist.image} alt={stylist.name} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-medium text-lg text-charcoal">{stylist.name}</h4>
                  <p className="text-taupe/60 text-sm">{stylist.role}</p>
                </button>
              ))}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-10"
            >
              <div className="grid grid-cols-5 gap-3">
                {days.map((date) => (
                  <button
                    key={date.toISOString()}
                    onClick={() => setBookingData({ ...bookingData, date, time: null })}
                    className={cn(
                      "flex flex-col items-center p-5 border rounded-xl transition-all",
                      bookingData.date?.toDateString() === date.toDateString() 
                        ? "border-charcoal bg-white shadow-md" 
                        : "border-beige bg-white hover:border-gold/50"
                    )}
                  >
                    <span className="text-[10px] uppercase tracking-widest text-taupe/60 mb-1">
                      {date.toLocaleDateString('sv-SE', { weekday: 'short' })}
                    </span>
                    <span className="text-xl font-serif text-charcoal">{date.getDate()}</span>
                  </button>
                ))}
              </div>

              {bookingData.date && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setBookingData({ ...bookingData, time })}
                      className={cn(
                        "py-4 border rounded-xl transition-all text-sm font-medium",
                        bookingData.time === time 
                          ? "bg-charcoal text-white border-charcoal shadow-lg" 
                          : "bg-white border-beige text-charcoal hover:border-gold"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 max-w-md mx-auto w-full"
            >
              <div className="space-y-4">
                <input 
                  type="text" 
                  className="input-field w-full"
                  placeholder="Ditt fullständiga namn"
                  value={bookingData.customer.name}
                  onChange={(e) => setBookingData({...bookingData, customer: {...bookingData.customer, name: e.target.value}})}
                />
                <input 
                  type="tel" 
                  className="input-field w-full"
                  placeholder="Telefonnummer"
                  value={bookingData.customer.phone}
                  onChange={(e) => setBookingData({...bookingData, customer: {...bookingData.customer, phone: e.target.value}})}
                />
                <input 
                  type="email" 
                  className="input-field w-full"
                  placeholder="E-postadress"
                  value={bookingData.customer.email}
                  onChange={(e) => setBookingData({...bookingData, customer: {...bookingData.customer, email: e.target.value}})}
                />
              </div>
              <div className="bg-beige/20 p-6 rounded-xl space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-taupe">Tjänst</span>
                  <span className="text-charcoal font-medium">{bookingData.service?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-taupe">Stylist</span>
                  <span className="text-charcoal font-medium">{bookingData.stylist?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-taupe">Tid</span>
                  <span className="text-charcoal font-medium">
                    {bookingData.date?.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' })}, {bookingData.time}
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center text-center space-y-8 py-12"
            >
              <div className="w-24 h-24 bg-gold text-white rounded-full flex items-center justify-center shadow-2xl">
                <CheckCircle2 size={48} />
              </div>
              <div className="space-y-3">
                <h3 className="text-4xl font-serif text-charcoal">Tack för din bokning!</h3>
                <p className="text-taupe leading-relaxed">
                  Vi har skickat en bekräftelse till <br />
                  <span className="font-medium text-charcoal">{bookingData.customer.email}</span>
                </p>
              </div>
              
              <div className="w-full max-w-sm border border-beige p-8 rounded-2xl bg-white shadow-lg space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-beige">
                  <span className="text-taupe uppercase tracking-widest text-[10px]">Bokningsnr</span>
                  <span className="font-bold text-charcoal">#DF-{Math.floor(10000 + Math.random() * 90000)}</span>
                </div>
                <div className="text-left space-y-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gold mb-1">Behandling</p>
                    <p className="font-medium text-charcoal">{bookingData.service?.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gold mb-1">Stylist</p>
                    <p className="font-medium text-charcoal">{bookingData.stylist?.name}</p>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gold mb-1">Datum</p>
                      <p className="font-medium text-charcoal">{bookingData.date?.toLocaleDateString('sv-SE', { day: 'numeric', month: 'long' })}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-widest text-gold mb-1">Tid</p>
                      <p className="font-medium text-charcoal">Kl {bookingData.time}</p>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setStep(1)}
                className="text-sm uppercase tracking-[0.2em] text-gold font-bold hover:text-charcoal transition-colors pt-4"
              >
                Gör en ny bokning
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Navigation */}
        {step < 5 && (
          <div className="mt-auto pt-10 flex justify-between items-center border-t border-beige">
            {step > 1 ? (
              <button 
                onClick={handleBack}
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-taupe hover:text-charcoal transition-colors font-bold"
              >
                <ChevronLeft size={16} /> Tillbaka
              </button>
            ) : <div />}
            
            <button
              disabled={!isStepValid()}
              onClick={handleNext}
              className={cn(
                "btn-primary px-12 py-4 flex items-center gap-3",
                !isStepValid() && "opacity-30 cursor-not-allowed bg-beige text-taupe/40"
              )}
            >
              {step === 4 ? "Bekräfta Bokning" : "Nästa steg"}
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingEngine;
