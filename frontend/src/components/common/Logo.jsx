import React from 'react';
import { Link } from 'react-router-dom';

const Logo = ({ size = 'md', className = '' }) => {
  const heightClasses = {
    sm: 'h-9 sm:h-10',
    md: 'h-12 sm:h-14',
    lg: 'h-16 sm:h-20'
  };

  return (
    <Link
      to="/"
      className={`group inline-flex items-center focus:outline-none ${className}`}
      aria-label="Ginger Cafe • Kitchen Home"
    >
      <img
        src="/images/ginger-logo.png"
        alt="Ginger Cafe • Kitchen"
        className={`${heightClasses[size] || heightClasses.md} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] select-none`}
      />
    </Link>
  );
};

export default Logo;
