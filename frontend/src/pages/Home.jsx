import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Calendar,
  Utensils,
  Star,
  ArrowRight,
  Check,
  Tag
} from 'lucide-react';
import { menuApi, offerApi, testimonialApi, galleryApi, aboutApi } from '../services/api';
import SectionHeader from '../components/common/SectionHeader';
import Button from '../components/common/Button';
import PopularDishesOrbit from '../components/home/PopularDishesOrbit';

const Home = () => {
  const { openReservation, onSelectFood } = useOutletContext();

  const [popularItems, setPopularItems] = useState([]);
  const [offers, setOffers] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [menuRes, offersRes, testRes, galRes, aboutRes] = await Promise.all([
          menuApi.getAll({ isBestseller: 'true' }),
          offerApi.getAll(),
          testimonialApi.getAll(),
          galleryApi.getAll({ featured: 'true' }),
          aboutApi.get()
        ]);

        if (menuRes.data) setPopularItems(menuRes.data.slice(0, 6));
        if (offersRes.data) setOffers(offersRes.data);
        if (testRes.data) setTestimonials(testRes.data);
        if (galRes.data) setGalleryImages(galRes.data.slice(0, 6));
        if (aboutRes.data) setAboutData(aboutRes.data);
      } catch (err) {
        console.error('Error fetching homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const pillars = [
    {
      number: '01',
      title: 'Multi-Cuisine Kitchen',
      desc: 'Slow-cooked Indian regional classics, wood-fired Neapolitan pizzas, and fresh Asian wok preparations made to order.'
    },
    {
      number: '02',
      title: 'Warm Dining Room',
      desc: 'Designed with natural timber, muted brass accents, and soft evening lighting for comfortable conversation.'
    },
    {
      number: '03',
      title: 'Family Gatherings',
      desc: 'Spacious tables, generous sharing platters, and attentive service suited for celebrations across generations.'
    },
    {
      number: '04',
      title: 'Fresh Ingredients Daily',
      desc: 'Whole spices ground in-house each morning, seasonal local produce, and zero artificial shortcuts.'
    }
  ];

  return (
    <div className="bg-[#0B0A09] text-[#F5F2EC] space-y-24 md:space-y-32">
      {/* 1. HERO VIDEO BANNER */}
      <section className="relative h-screen min-h-[600px] flex items-end justify-center overflow-hidden pb-10 bg-black">
        <div className="absolute inset-0 z-0">
          <video
            src="/videos/hero-banner.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover brightness-110 contrast-[1.03]"
          />
          {/* Minimal bottom edge blend only so video stays 100% clear */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0A09] to-transparent pointer-events-none" />
        </div>

        {/* Clean Bottom CTAs */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <Button
              variant="red"
              size="lg"
              icon={Calendar}
              onClick={() => openReservation()}
            >
              Book a Table
            </Button>

            <Link to="/menu">
              <Button
                variant="glass"
                size="lg"
                icon={Utensils}
              >
                Explore Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. RESTAURANT PILLARS (MINIMAL EDITORIAL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Kitchen & Dining"
          title="Thoughtful Food, Warm Hospitality"
          subtitle="Everything we serve is rooted in honest cooking and unhurried hospitality."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-10">
          {pillars.map((item) => (
            <div key={item.number} className="space-y-3">
              <span className="text-xs font-mono text-[#C8A45D] block">{item.number}</span>
              <h3 className="font-serif text-xl font-normal text-[#F5F2EC]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A39B8F] leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. POPULAR DISHES (3D GSAP ANTI-CLOCKWISE ORBIT) */}
      <PopularDishesOrbit onSelectFood={onSelectFood} />

      {/* 4. ABOUT GINGER PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-y border-white/10 py-16 lg:py-24">
          {/* Authentic Dining Room Image */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#141210]">
              <img
                src={
                  aboutData?.interiorImages?.[0] ||
                  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&auto=format&fit=crop&q=85'
                }
                alt="Dining room at Ginger Cafe & Kitchen"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Story Content */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8A45D] block">
              Our Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#F5F2EC] leading-tight">
              A Table Built Around Good Company
            </h2>
            <p className="text-sm sm:text-base text-[#A39B8F] leading-relaxed font-light">
              {aboutData?.story ||
                'At Ginger Cafe • Kitchen, dining is unhurried. From slow-simmered handi biryanis to wood-fired sourdough pizzas, our kitchen honors classic recipes alongside modern tastes.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-[#E6DDD0]">
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#C8A45D]" />
                <span>Freshly ground spices daily</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#C8A45D]" />
                <span>Slow 16-hour simmered dals</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#C8A45D]" />
                <span>Wood-fired sourdough ovens</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#C8A45D]" />
                <span>Single-estate Arabica coffee</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-5">
              <Link to="/about">
                <Button variant="outline" size="md">
                  Read Our Story
                </Button>
              </Link>
              <button
                onClick={() => openReservation()}
                className="text-xs uppercase tracking-[0.18em] text-[#C8A45D] hover:text-white transition-colors"
              >
                Reserve a Table →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SPECIAL OFFERS */}
      {offers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Seasonal Privileges"
            title="Dining Offers"
            subtitle="Thoughtful seasonal offers available for dine-in reservations and afternoon gatherings."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <div
                key={offer._id}
                className="bg-[#12100E] border border-white/10 p-7 flex flex-col justify-between hover:border-[#C8A45D]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C8A45D] tracking-wider uppercase">
                      <Tag className="w-3.5 h-3.5" /> {offer.code}
                    </span>
                    <span className="text-lg font-serif text-[#F5F2EC]">
                      {offer.discountPercent}% Off
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-normal text-[#F5F2EC] mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-[#A39B8F] leading-relaxed mb-6 font-light">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-[#78716A]">
                    Valid until {new Date(offer.validUntil).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => openReservation(offer.code)}
                    className="text-xs uppercase tracking-[0.15em] text-[#C8A45D] hover:text-white transition-colors"
                  >
                    Reserve →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. CUSTOMER REVIEWS */}
      {testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Guest Notes"
            title="From Our Tables"
            subtitle="Reflections from guests who have celebrated dinners, lunches, and milestones with us."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((item) => (
              <blockquote
                key={item._id}
                className="border-t border-white/15 pt-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C8A45D] mb-4">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C8A45D] text-[#C8A45D]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#E6DDD0] leading-relaxed font-light mb-6">
                    “{item.comment}”
                  </p>
                </div>

                <footer className="flex items-center gap-3 pt-4">
                  <img
                    src={item.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                    alt={item.customerName}
                    loading="lazy"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <cite className="not-italic font-serif text-sm text-[#F5F2EC] block">
                      {item.customerName}
                    </cite>
                    <span className="text-[11px] text-[#78716A]">
                      {(item.role || 'Guest').replace(/verified\s*/i, '')}
                    </span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* 7. GALLERY PREVIEW */}
      {galleryImages.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8A45D] mb-2 block">
                Atmosphere & Craft
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#F5F2EC] tracking-tight">
                Inside Ginger
              </h2>
            </div>
            <Link to="/gallery">
              <Button variant="outline" size="sm" icon={ArrowRight}>
                View Gallery
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {galleryImages.map((img) => (
              <Link
                key={img._id}
                to="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-[#141210]"
              >
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A45D] block">
                      {img.category}
                    </span>
                    <h4 className="font-serif text-sm text-white mt-0.5">
                      {img.title}
                    </h4>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
