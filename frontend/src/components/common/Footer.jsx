import React from 'react';

const Footer = ({ onOpenReservation }) => {
  return (
    <footer className="relative w-full h-[380px] sm:h-[440px] lg:h-[500px] overflow-hidden bg-black flex items-center justify-center">
      {/* Full-Width Background Video */}
      <video
        src="/videos/footer-reserve.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/35 pointer-events-none" />

      {/* Centered Editorial Reserve CTA */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-none drop-shadow-md">
          Reserve a Table
        </h2>
        <p className="text-sm sm:text-base text-white/90 font-light mt-3 drop-shadow-sm">
          Join us for an unforgettable culinary experience.
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={onOpenReservation}
            className="inline-flex items-center justify-center rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white px-9 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-200 shadow-lg"
          >
            BOOK NOW
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
