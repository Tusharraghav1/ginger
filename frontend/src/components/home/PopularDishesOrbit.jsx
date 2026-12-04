import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

const ORBIT_DISHES = [
  {
    id: 'malai-kebab',
    name: 'Malai Seekh Kebab',
    category: 'Starters',
    price: 480,
    isVeg: false,
    image: '/images/dishes/dish-malai-kebab.png',
    description:
      'Charcoal-grilled chicken seekh kebabs simmered in rich cashew cream, crushed black pepper, and fresh coriander.',
    ingredients: ['Chicken Mince', 'Cashew Cream', 'White Pepper', 'Coriander', 'Onion Rings'],
    spiceLevel: 'Mild',
    preparationTime: '18 mins',
    servingSize: '4 Pieces (Full)',
    highlights: [
      'Hand-minced chicken marinated overnight in cashew & cream cheese',
      'Skewered over live glowing charcoal for a delicate smoky crust',
      'Finished with freshly cracked white pepper and aromatic coriander'
    ]
  },
  {
    id: 'biryani-platter',
    name: 'Awadhi Biryani & Kebab Platter',
    category: 'Indian',
    price: 540,
    isVeg: false,
    image: '/images/dishes/dish-biryani-platter.png',
    description:
      'Saffron-infused basmati biryani served alongside smoky seekh kebabs, mint chutney, and a chilled cola.',
    ingredients: ['Aged Basmati', 'Saffron', 'Seekh Kebab', 'Mint Chutney', 'Roasted Cashews'],
    spiceLevel: 'Medium',
    preparationTime: '25 mins',
    servingSize: '1 Platter + Drink',
    highlights: [
      'Long-grain aged basmati slow-cooked on dum with pure saffron strands',
      'Paired with two juicy tandoor-charred chicken seekh kebabs',
      'Served complete with house mint raita, crispy shallots, and chilled cola'
    ]
  },
  {
    id: 'gulab-jamun',
    name: 'Royal Shahi Gulab Jamun',
    category: 'Desserts',
    price: 240,
    isVeg: true,
    image: '/images/dishes/dish-gulab-jamun.png',
    description:
      'Warm khoya dumplings steeped in saffron cardamom syrup, garnished with pistachio slivers and silver leaf.',
    ingredients: ['Khoya', 'Saffron Syrup', 'Cardamom', 'Pistachios', 'Silver Vark'],
    spiceLevel: 'Mild',
    preparationTime: '10 mins',
    servingSize: '3 Pieces',
    highlights: [
      'Crafted from slow-reduced milk khoya for a melt-in-mouth center',
      'Soaked in warm rose-water, green cardamom, and Kashmiri saffron syrup',
      'Topped with roasted pistachios, almonds, and edible silver leaf'
    ]
  },
  {
    id: 'samosa',
    name: 'Crispy Punjabi Samosa',
    category: 'Starters',
    price: 180,
    isVeg: true,
    image: '/images/dishes/dish-samosa.png',
    description:
      'Flaky golden pastry triangles stuffed with spiced potatoes and green peas, served with mint and tamarind chutneys.',
    ingredients: ['Spiced Potato', 'Green Peas', 'Roasted Cumin', 'Mint Chutney', 'Tamarind'],
    spiceLevel: 'Medium',
    preparationTime: '12 mins',
    servingSize: '3 Pieces',
    highlights: [
      'Hand-rolled ajwain pastry fried crisp in small batches',
      'Stuffed with crushed coriander seeds, roasted cumin, and green peas',
      'Served with fresh pudina-coriander and sweet tamarind-dates chutney'
    ]
  },
  {
    id: 'aloo-tikki-chaat',
    name: 'Dilli Aloo Tikki Chaat',
    category: 'Starters',
    price: 220,
    isVeg: true,
    image: '/images/dishes/dish-chaat.png',
    description:
      'Crisp potato patties topped with whipped yogurt, spiced chickpeas, tamarind glaze, sev, and fresh pomegranate.',
    ingredients: ['Potato Patty', 'Sweet Yogurt', 'Chickpeas', 'Pomegranate', 'Crispy Sev'],
    spiceLevel: 'Medium',
    preparationTime: '12 mins',
    servingSize: '1 Full Plate',
    highlights: [
      'Tawa-griddled golden potato patties with crisp caramelized edges',
      'Layered with chilled sweet dahi, spicy green chutney, and tangy sonth',
      'Finished with fine besan sev, ginger juliennes, and ruby pomegranate'
    ]
  },
  {
    id: 'royal-thali',
    name: 'Ginger Royal Thali',
    category: 'Main Course',
    price: 680,
    isVeg: true,
    image: '/images/dishes/dish-thali.png',
    description:
      'A grand feast featuring Paneer Butter Masala, Dal Makhani, Veg Biryani, assorted tandoori breads, raita, and dessert.',
    ingredients: ['Paneer Masala', 'Dal Makhani', 'Veg Biryani', 'Garlic Naan', 'Gulab Jamun'],
    spiceLevel: 'Medium',
    preparationTime: '25 mins',
    servingSize: 'Grand Platter',
    highlights: [
      'Complete multi-course Indian feast on a single handcrafted terracotta thali',
      'Includes 16-hour simmered Dal Makhani, Paneer Masala, and Veg Biryani',
      'Accompanied by buttered tandoori rotis, raita, chutneys, gulab jamun, and cola'
    ]
  }
];

const PopularDishesOrbit = ({ onSelectFood }) => {
  const sectionRef = useRef(null);
  const ringRef = useRef(null);
  const dishRefs = useRef([]);
  const [activeDish, setActiveDish] = useState(ORBIT_DISHES[0]);
  const [orbitRadius, setOrbitRadius] = useState(250);

  // Responsive orbit radius
  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 480) setOrbitRadius(140);
      else if (window.innerWidth < 768) setOrbitRadius(195);
      else if (window.innerWidth < 1024) setOrbitRadius(255);
      else setOrbitRadius(305);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // GSAP Infinite Anti-Clockwise Orbit (Individual dishes stay upright & uniform size)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ORBIT_DURATION = 36;

    const ctx = gsap.context(() => {
      // Entire ring rotates anti-clockwise (-360 deg) in an infinite loop
      gsap.to(ringRef.current, {
        rotation: -360,
        duration: ORBIT_DURATION,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      });

      // Counter-rotate each dish (+360 deg at exact same speed) so individual dishes stay upright & stop spinning
      dishRefs.current.forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          rotation: 360,
          duration: ORBIT_DURATION,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%'
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8A45D] mb-2 block">
            From The Menu
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#F5F2EC] tracking-tight">
            Popular Dishes
          </h2>
        </div>

        <Link to="/menu">
          <Button variant="outline" size="sm" icon={ArrowRight}>
            View Full Menu
          </Button>
        </Link>
      </div>

      {/* Orbital Stage */}
      <div className="relative flex flex-col items-center justify-center min-h-[480px] sm:min-h-[640px] lg:min-h-[840px]">
        {/* Circular orbit container */}
        <div
          className="relative flex items-center justify-center"
          style={{
            width: orbitRadius * 2 + 224,
            height: orbitRadius * 2 + 224
          }}
        >
          {/* Thin subtle orbit guide line */}
          <div
            className="absolute rounded-full border border-white/10 pointer-events-none"
            style={{
              width: orbitRadius * 2,
              height: orbitRadius * 2
            }}
          />

          {/* Rotating Outer Ring (Anti-Clockwise) */}
          <div
            ref={ringRef}
            className="absolute inset-0 flex items-center justify-center"
          >
            {ORBIT_DISHES.map((dish, index) => {
              const angleRad = ((index * 60 - 90) * Math.PI) / 180;
              const x = Math.cos(angleRad) * orbitRadius;
              const y = Math.sin(angleRad) * orbitRadius;

              return (
                <div
                  key={dish.id}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0)`
                  }}
                  className="absolute flex items-center justify-center"
                >
                  {/* Individual Dish (Upright, Fixed Uniform Size, Non-Clickable) */}
                  <div
                    ref={(el) => (dishRefs.current[index] = el)}
                    onMouseEnter={() => setActiveDish(dish)}
                    className="group relative w-32 h-32 sm:w-44 sm:h-44 lg:w-56 lg:h-56"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="w-full h-full object-contain drop-shadow-[0_18px_25px_rgba(0,0,0,0.85)] select-none pointer-events-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Dish Info Spotlight */}
          <div className="relative z-20 max-w-[200px] sm:max-w-[260px] text-center px-3 pointer-events-auto">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8A45D] block mb-1">
              {activeDish.category} • ₹{activeDish.price}
            </span>
            <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#F5F2EC] leading-snug">
              {activeDish.name}
            </h3>
            <p className="hidden sm:block text-xs text-[#A39B8F] font-light mt-2 line-clamp-2 leading-relaxed">
              {activeDish.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDishesOrbit;
