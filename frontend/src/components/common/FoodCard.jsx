import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const FoodCard = ({ item, onSelect }) => {
  const {
    name,
    description,
    category,
    price,
    discountPrice,
    image,
    isVeg,
    isBestseller
  } = item;

  return (
    <article className="group flex flex-col justify-between bg-transparent">
      <div>
        {/* Clean, unobstructed Food Photograph */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#141210]">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {isBestseller && (
            <span className="absolute top-3 left-3 bg-[#0B0A09]/80 backdrop-blur-sm text-[#E6DDD0] text-[10px] font-medium uppercase tracking-[0.18em] px-2.5 py-1">
              Chef’s Pick
            </span>
          )}
        </div>

        {/* Dish Details */}
        <div className="pt-4">
          <div className="flex items-center gap-2 mb-1.5">
            {/* Discreet Veg / Non-Veg Mark */}
            <span
              className={`inline-flex items-center justify-center w-3.5 h-3.5 border flex-shrink-0 ${
                isVeg ? 'border-emerald-600/80' : 'border-rose-600/80'
              }`}
              title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              />
            </span>
            <h3 className="font-serif text-xl font-normal text-[#F5F2EC]">
              {name}
            </h3>
          </div>

          <span className="text-[11px] uppercase tracking-[0.18em] text-[#8F877C] block mb-2">
            {category}
          </span>

          <p className="text-xs text-[#A39B8F] line-clamp-2 leading-relaxed font-light">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
};

export default FoodCard;
