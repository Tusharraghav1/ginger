import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, Flame, Clock, Utensils, Sparkles, Check } from 'lucide-react';

const getDefaultHighlights = (item) => {
  if (item.highlights && item.highlights.length > 0) {
    return item.highlights;
  }

  const cat = (item.category || '').toLowerCase();
  if (cat.includes('dessert')) {
    return [
      'Prepared fresh in small batches with pure saffron & cardamom',
      'Rich traditional taste with balanced natural sweetness',
      'Garnished with hand-sliced pistachios and almonds'
    ];
  }
  if (cat.includes('beverage')) {
    return [
      'Brewed fresh using single-estate ingredients',
      'Zero artificial syrups or synthetic preservatives',
      'Served chilled or piping hot to order'
    ];
  }
  return [
    'Whole spices roasted and stone-ground fresh in-house',
    'Cooked to order with farm-fresh ingredients and zero artificial colors',
    'Balanced aroma, texture, and authentic regional flavors'
  ];
};

const FoodDetailModal = ({ item, isOpen, onClose }) => {
  const dishImgRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Smooth Anti-Clockwise Dish Rotation inside Modal
  useEffect(() => {
    if (!isOpen || !dishImgRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tween = gsap.fromTo(
      dishImgRef.current,
      { rotation: 0 },
      {
        rotation: -360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      }
    );

    return () => {
      tween.kill();
    };
  }, [isOpen, item]);

  if (!isOpen || !item) return null;

  const highlights = getDefaultHighlights(item);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#12100E] rounded-md border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#1C1815] text-[#E6DDD0] hover:text-white hover:bg-[#2A241F] transition-colors border border-white/15"
          aria-label="Close dish details"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Showcase: Full Uncropped Anti-Clockwise Rotating Dish */}
          <div className="md:col-span-5 relative bg-[#0B0A09] p-8 sm:p-10 flex flex-col items-center justify-center min-h-[280px] sm:min-h-[380px] border-b md:border-b-0 md:border-r border-white/10 overflow-hidden">
            {/* Veg / Non-Veg Tag */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#141210] px-3 py-1 rounded-full border border-white/10">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              />
              <span className="text-[11px] font-medium text-[#E6DDD0]">
                {item.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
              </span>
            </div>

            {/* Complete Dish Image (Never Cropped) */}
            <div className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
              <img
                ref={dishImgRef}
                src={item.image}
                alt={item.name}
                className="w-full h-full object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.85)] select-none"
              />
            </div>
          </div>

          {/* Right Specifications & Culinary Highlights */}
          <div className="md:col-span-7 p-6 sm:p-8 max-h-[82vh] overflow-y-auto space-y-6">
            {/* Category + Name + Price */}
            <div className="pr-8">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A45D] font-medium block mb-1.5">
                {item.category}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F2EC] leading-snug">
                  {item.name}
                </h2>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl sm:text-2xl font-semibold text-[#C8A45D]">
                    ₹{item.price}
                  </span>
                  {item.discountPrice > 0 && item.discountPrice < item.price && (
                    <span className="text-xs text-[#78716A] line-through">
                      ₹{item.discountPrice}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#A39B8F] leading-relaxed font-light mt-3">
                {item.description}
              </p>
            </div>

            {/* Dish Specifications */}
            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C8A45D] mb-2.5">
                Dish Specifications
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 bg-[#181512] border border-white/10 rounded-sm">
                  <div className="flex items-center gap-1.5 text-[#8F877C] text-[10px] uppercase tracking-wider mb-0.5">
                    <Flame className="w-3 h-3 text-[#C8A45D]" />
                    <span>Spice</span>
                  </div>
                  <strong className="text-[#F5F2EC] font-medium">
                    {item.spiceLevel || 'Medium'}
                  </strong>
                </div>

                <div className="p-2.5 bg-[#181512] border border-white/10 rounded-sm">
                  <div className="flex items-center gap-1.5 text-[#8F877C] text-[10px] uppercase tracking-wider mb-0.5">
                    <Clock className="w-3 h-3 text-[#C8A45D]" />
                    <span>Prep Time</span>
                  </div>
                  <strong className="text-[#F5F2EC] font-medium">
                    {item.preparationTime || '15-20 mins'}
                  </strong>
                </div>

                <div className="col-span-2 sm:col-span-1 p-2.5 bg-[#181512] border border-white/10 rounded-sm">
                  <div className="flex items-center gap-1.5 text-[#8F877C] text-[10px] uppercase tracking-wider mb-0.5">
                    <Utensils className="w-3 h-3 text-[#C8A45D]" />
                    <span>Portion</span>
                  </div>
                  <strong className="text-[#F5F2EC] font-medium">
                    {item.servingSize || '1-2 Servings'}
                  </strong>
                </div>
              </div>
            </div>

            {/* What Makes It Special (Khubi) */}
            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C8A45D] mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Signature Craft & Highlights</span>
              </h4>
              <ul className="space-y-2">
                {highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#E6DDD0]/90 font-light">
                    <Check className="w-3.5 h-3.5 text-[#C8A45D] flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fresh Key Ingredients */}
            {item.ingredients && item.ingredients.length > 0 && (
              <div className="pt-2 border-t border-white/10">
                <h4 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8F877C] mb-2.5">
                  Key Ingredients
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-[#181512] text-[#E6DDD0] px-2.5 py-1 rounded-sm border border-white/10"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetailModal;
