import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Utensils,
  Users,
  Sparkles,
  Wine,
  Briefcase,
  Calendar,
  ShoppingBag,
  Truck,
  CheckCircle2,
  Send,
  MessageSquare,
  Clock,
  Phone
} from 'lucide-react';
import { serviceApi, contactApi } from '../services/api';
import SectionHeader from '../components/common/SectionHeader';
import Button from '../components/common/Button';

const iconMap = {
  Utensils,
  Users,
  Sparkles,
  Wine,
  Briefcase,
  Calendar,
  ShoppingBag,
  Truck
};

const Services = () => {
  const { openReservation } = useOutletContext();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Enquiry form state
  const [enquiryForm, setEnquiryForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'Event & Catering Inquiry',
    type: 'catering',
    eventDate: '',
    guestCount: 25,
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ loading: false, success: '', error: '' });

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await serviceApi.getAll();
        if (res.data) setServices(res.data);
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: '', error: '' });

    try {
      const res = await contactApi.create(enquiryForm);
      setFormStatus({
        loading: false,
        success: 'Thank you! Your event inquiry has been received. Our hospitality concierge will contact you within 24 hours.',
        error: ''
      });
      setEnquiryForm({
        fullName: '',
        email: '',
        phone: '',
        subject: 'Event & Catering Inquiry',
        type: 'catering',
        eventDate: '',
        guestCount: 25,
        message: ''
      });
    } catch (err) {
      setFormStatus({
        loading: false,
        success: '',
        error: err.message || 'Failed to submit inquiry'
      });
    }
  };

  return (
    <div className="pt-24 space-y-24 md:space-y-32 pb-20">
      {/* 1. HERO BANNER */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1920&auto=format&fit=crop&q=80"
            alt="Ginger Events"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/85 to-black/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A45D] mb-3 block">
            Bespoke Hospitality
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-medium text-white tracking-tight mb-6">
            Our Premium Services
          </h1>
          <p className="text-base sm:text-lg text-[#C7C0B4] font-light max-w-2xl mx-auto leading-relaxed">
            From intimate candlelit dinners to royal multi-cuisine banquet catering for 1,500 guests. Experience hospitaliy tailored to perfection.
          </p>
        </div>
      </section>

      {/* 2. SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((svc) => {
            const Icon = iconMap[svc.icon] || Utensils;
            return (
              <div
                key={svc._id}
                className="group bg-[#12100E] rounded-sm border border-white/10 overflow-hidden hover:border-[#C8A45D]/50 transition-all duration-300  flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D0A07]">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#15110C] via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4 p-3 rounded-sm bg-black/80 backdrop-blur-md border border-[#C8A45D]/50/40 text-[#E6DDD0]">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-8">
                    <h3 className="font-serif text-2xl font-medium text-white group-hover:text-[#E6DDD0] transition-colors mb-3">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C7C0B4] font-light leading-relaxed mb-6">
                      {svc.fullDescription || svc.shortDescription}
                    </p>

                    {/* Features list */}
                    {svc.features && svc.features.length > 0 && (
                      <div className="space-y-2 mb-6">
                        {svc.features.map((feat, i) => (
                          <div key={i} className="flex items-center gap-2.5 text-xs text-white/90">
                            <CheckCircle2 className="w-4 h-4 text-[#C8A45D] flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 sm:px-8 pt-0 border-t border-white/10 mt-4 flex items-center justify-between">
                  {svc.title.includes('Table') || svc.title.includes('Dine') ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => openReservation()}
                    >
                      Reserve Now
                    </Button>
                  ) : (
                    <a
                      href="#enquiry-form"
                      className="text-xs font-semibold uppercase tracking-wider text-[#C8A45D] hover:text-[#E6DDD0] transition-colors flex items-center gap-1.5"
                    >
                      <span>Inquire For Booking</span>
                      <span>→</span>
                    </a>
                  )}
                  <span className="text-[11px] text-[#8F877C]">
                    Ginger Hospitality Concierge
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. DEDICATED EVENT & CATERING ENQUIRY FORM */}
      <section id="enquiry-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#12100E] rounded-sm border border-[#C8A45D]/50 p-8 sm:p-12 shadow-lg">
          <SectionHeader
            eyebrow="Custom Arrangements"
            title="Event & Catering Inquiry"
            subtitle="Planning a birthday celebration, private gathering, or corporate luncheon? Share your details and our team will craft a customized proposal."
          />

          <form onSubmit={handleEnquirySubmit} className="space-y-5">
            {formStatus.success && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs sm:text-sm flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span>{formStatus.success}</span>
              </div>
            )}

            {formStatus.error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs">
                {formStatus.error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Singhania"
                  value={enquiryForm.fullName}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, fullName: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={enquiryForm.phone}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={enquiryForm.email}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Event / Service Type
                </label>
                <select
                  value={enquiryForm.type}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, type: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none [color-scheme:dark]"
                >
                  <option value="catering">Outdoor Catering Services</option>
                  <option value="event">Private Party / Celebration</option>
                  <option value="general">Corporate Luncheon / Dinner</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Expected Event Date
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={enquiryForm.eventDate}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, eventDate: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none [color-scheme:dark]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Estimated Guest Count
                </label>
                <input
                  type="number"
                  min="5"
                  max="1500"
                  value={enquiryForm.guestCount}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, guestCount: Number(e.target.value) })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                Event Requirements / Menu Preferences *
              </label>
              <textarea
                rows="4"
                required
                placeholder="Tell us about the occasion, dietary preferences (e.g. Pure Veg, Jain options), venue location, or specific dishes desired..."
                value={enquiryForm.message}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                className="w-full bg-[#171411] border border-white/10 rounded-xl p-3.5 text-sm text-white placeholder-[#8F877C] focus:border-[#C8A45D]/50 focus:outline-none"
              ></textarea>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3.5"
              loading={formStatus.loading}
              icon={Send}
            >
              Submit Event Proposal Request
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Services;
