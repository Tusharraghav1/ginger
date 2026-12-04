import React, { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import {
  Award,
  Users,
  Utensils,
  Star,
  Sparkles,
  Heart,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Flame,
  ChefHat
} from 'lucide-react';
import { aboutApi, testimonialApi } from '../services/api';
import SectionHeader from '../components/common/SectionHeader';
import Button from '../components/common/Button';

const About = () => {
  const { openReservation } = useOutletContext();
  const [aboutData, setAboutData] = useState(null);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const [resAbout, resTest] = await Promise.all([
          aboutApi.get(),
          testimonialApi.getAll()
        ]);
        if (resAbout.data) setAboutData(resAbout.data);
        if (resTest.data) setTestimonials(resTest.data);
      } catch (err) {
        console.error('Error fetching about data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAboutData();
  }, []);

  const whyChooseReasons = [
    {
      title: 'Time-Honored Handi Cooking',
      desc: 'Our royal Indian gravies and dum biryanis simmer slowly over smoldering charcoal, capturing the soul of authentic royal heritage.'
    },
    {
      title: '450°C Italian Woodfire Craft',
      desc: 'Naturally fermented 36-hour sourdough bases baked directly on volcanic stone for that delicate crisp crunch and fragrant aroma.'
    },
    {
      title: 'Zero Compromise On Ingredients',
      desc: 'We source certified single-origin olive oil, pure saffron threads, and farm-fresh cream. No artificial colors, preservatives, or MSG.'
    },
    {
      title: 'Opulent Black & Gold Ambiance',
      desc: 'Custom acoustics, intimate lighting, velvet banquettes, and white-glove hospitality create an atmosphere designed for relaxation.'
    }
  ];

  return (
    <div className="pt-24 space-y-24 md:space-y-32">
      {/* 1. HERO BANNER */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1920&auto=format&fit=crop&q=80"
            alt="About Ginger"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/85 to-black/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A45D] mb-3 block">
            About Ginger Cafe • Kitchen
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-medium text-white tracking-tight mb-6">
            Where Flavours Tell A Story
          </h1>
          <p className="text-base sm:text-lg text-[#C7C0B4] font-light max-w-2xl mx-auto leading-relaxed">
            {aboutData?.shortIntro ||
              'A multi-cuisine haven where ancestral culinary craft converges with modern luxury. Eat, Relax, and Repeat.'}
          </p>
        </div>
      </section>

      {/* 2. OUR STORY & PHILOSOPHY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A45D] mb-2 block">
              The Genesis
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white leading-tight mb-6">
              Our Culinary Journey
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#C7C0B4] font-light leading-relaxed">
              <p>
                {aboutData?.story ||
                  'Founded with a bold dream to reimagine restaurant hospitality, Ginger Cafe • Kitchen bridges regional Indian culinary grandeur with contemporary global tastes. We believe every meal should be a celebrated pause in a fast-paced world.'}
              </p>
              <p>
                From hand-grinding small batches of whole cardamom, mace, and cloves every morning, to importing San Marzano tomatoes for our wood-fired pizzas, our kitchen refuses all shortcuts. Our sauces develop their signature complexity through hours of patient reduction, never through artificial thickeners.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-6">
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-medium text-[#E6DDD0] block">
                  Eat • Relax • Repeat
                </span>
                <span className="text-xs text-[#8F877C] uppercase tracking-wider">
                  The Ginger Philosophy
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80"
                alt="Chefs in Kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#12100E] border border-[#C8A45D]/50 p-6 rounded-sm shadow-2xl max-w-xs hidden sm:block">
              <span className="text-xs uppercase tracking-widest text-[#C8A45D] font-medium block mb-1">
                Authentic Craft
              </span>
              <p className="text-xs text-[#C7C0B4] leading-relaxed font-light">
                Every curry hand-stirred. Every dough cold-proofed. Every guest treated as family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#12100E] rounded-sm border border-white/10 p-8 sm:p-10 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-[#C8A45D]/10 border border-[#C8A45D]/50/30 flex items-center justify-center text-[#C8A45D] mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-medium text-white mb-3">Our Mission</h3>
            <p className="text-sm text-[#C7C0B4] font-light leading-relaxed">
              {aboutData?.mission ||
                'To elevate dining into an art form by delivering unparalleled multi-cuisine gastronomy, warm bespoke service, and a lavish ambiance that nurtures human connection.'}
            </p>
          </div>

          <div className="bg-[#12100E] rounded-sm border border-white/10 p-8 sm:p-10 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-[#C8A45D]/10 border border-[#C8A45D]/50/30 flex items-center justify-center text-[#C8A45D] mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-medium text-white mb-3">Our Vision</h3>
            <p className="text-sm text-[#C7C0B4] font-light leading-relaxed">
              {aboutData?.vision ||
                'To stand as a nationally celebrated benchmark of culinary excellence, revered for authentic tastes, uncompromised purity, and a community of fulfilled patrons.'}
            </p>
          </div>
        </div>
      </section>

      {/* 4. FOOD PHILOSOPHY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#1C160F] via-[#120E0A] to-[#1C160F] rounded-sm border border-white/10 p-8 sm:p-14 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C8A45D] font-medium block mb-2">
            Purity First
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white mb-6">
            Our Food Philosophy
          </h2>
          <p className="text-sm sm:text-base text-[#C7C0B4] font-light max-w-3xl mx-auto leading-relaxed mb-8">
            {aboutData?.foodPhilosophy ||
              'Great cooking begins with reverence for the harvest. We source seasonal vegetables from regional organic farms, press our own pure ghee, and slow-cook our dishes using copper and earthen handis to retain vital micronutrients and aromas.'}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto text-left">
            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="font-serif text-lg font-medium text-[#E6DDD0] block">Organic First</span>
              <span className="text-[11px] text-[#8F877C]">Farm-fresh local crops</span>
            </div>
            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="font-serif text-lg font-medium text-[#E6DDD0] block">Natural Ghee</span>
              <span className="text-[11px] text-[#8F877C]">Artisanal bilona churned</span>
            </div>
            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="font-serif text-lg font-medium text-[#E6DDD0] block">No MSG</span>
              <span className="text-[11px] text-[#8F877C]">100% natural seasonings</span>
            </div>
            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <span className="font-serif text-lg font-medium text-[#E6DDD0] block">Clay Tandoor</span>
              <span className="text-[11px] text-[#8F877C]">Smoky charcoal aroma</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE GINGER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Distinctive Hospitality"
          title="Why Choose Ginger?"
          subtitle="Four cornerstone pillars that distinguish our cafe and kitchen experience."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseReasons.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#12100E] p-6 rounded-sm border border-white/10 hover:border-[#C8A45D]/50 transition-all"
            >
              <span className="font-serif text-3xl font-medium text-[#C8A45D] block mb-3">
                0{idx + 1}
              </span>
              <h4 className="font-serif text-lg font-medium text-white mb-2">
                {item.title}
              </h4>
              <p className="text-xs text-[#C7C0B4] leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. RESTAURANT INTERIOR SHOWCASE */}
      {aboutData?.interiorImages && aboutData.interiorImages.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Sanctuary"
            title="Architectural Elegance"
            subtitle="Explore our dining halls, candlelit terrace, and private lounge."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutData.interiorImages.map((img, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-sm overflow-hidden border border-white/10 bg-[#12100E]"
              >
                <img
                  src={img}
                  alt={`Ginger Interior ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. GUEST WELCOME BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="rounded-sm border border-[#C8A45D]/50 bg-gradient-to-r from-[#1E1710] to-[#120E0A] p-10 sm:p-14 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white mb-4">
            Be Our Honoured Guest
          </h2>
          <p className="text-sm sm:text-base text-[#C7C0B4] font-light max-w-lg mx-auto">
            Experience the culinary artistry, royal ambience, and hospitality that has made Ginger a cherished destination.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
