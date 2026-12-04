import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  icon: Icon,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-full transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-[#C8A45D] disabled:opacity-60 disabled:cursor-not-allowed tracking-wide';

  const variants = {
    primary:
      'bg-[#C8A45D] text-[#0B0A09] font-semibold hover:bg-[#D6B676]',
    red:
      'bg-[#B91C1C] text-white font-semibold hover:bg-[#991B1B]',
    outline:
      'border border-[#C8A45D]/70 text-[#F4EFE6] bg-transparent hover:bg-[#C8A45D] hover:text-[#0B0A09]',
    dark:
      'border border-white/15 text-[#F4EFE6] bg-[#141210] hover:border-[#C8A45D] hover:text-[#C8A45D]',
    glass:
      'bg-black/40 backdrop-blur-md border border-white/25 text-white hover:bg-black/60 hover:border-[#C8A45D]'
  };

  const sizes = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-xs sm:text-sm px-6 py-2.5 gap-2',
    lg: 'text-xs sm:text-sm uppercase tracking-[0.15em] px-7 py-3.5 gap-2.5'
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : Icon ? (
        <Icon className="w-4 h-4" />
      ) : null}
      <span>{children}</span>
    </button>
  );
};

export default Button;
