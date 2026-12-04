import React from 'react';

const SectionHeader = ({
  eyebrow = '',
  title = '',
  subtitle = '',
  align = 'center',
  className = ''
}) => {
  const alignments = {
    center: 'text-center mx-auto items-center',
    left: 'text-left items-start',
    right: 'text-right items-end'
  };

  return (
    <div className={`flex flex-col max-w-2xl mb-12 md:mb-14 ${alignments[align] || alignments.center} ${className}`}>
      {eyebrow && (
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8A45D] mb-2.5 inline-block">
          {eyebrow}
        </span>
      )}

      {title && (
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#F5F2EC] tracking-tight leading-tight">
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="text-sm sm:text-base text-[#A39B8F] font-light leading-relaxed mt-3.5 max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
