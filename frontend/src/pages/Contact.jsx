import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Calendar,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter,
  Sparkles
} from 'lucide-react';
import { contactApi } from '../services/api';
import SectionHeader from '../components/common/SectionHeader';
import Button from '../components/common/Button';

const Contact = () => {
  const { openReservation } = useOutletContext();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General Dining Inquiry',
    message: '',
    type: 'general'
  });

  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });

    try {
      const res = await contactApi.create(formData);
      setStatus({
        loading: false,
        success: 'Thank you! Your message has been received. Our team will get back to you shortly.',
        error: ''
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: 'General Dining Inquiry',
        message: '',
        type: 'general'
      });
    } catch (err) {
      setStatus({
        loading: false,
        success: '',
        error: err.message || 'Failed to send message. Please try again or call us directly.'
      });
    }
  };

  return (
    <div className="pt-24 space-y-20 pb-20">
      {/* 1. HERO BANNER */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&auto=format&fit=crop&q=80"
            alt="Contact Ginger"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/85 to-black/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A45D] mb-3 block">
            Connect With Ginger
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-medium text-white tracking-tight mb-4">
            Contact & Location
          </h1>
          <p className="text-base sm:text-lg text-[#C7C0B4] font-light max-w-xl mx-auto">
            We are here to assist with reservations, catering inquiries, and special celebrations.
          </p>
        </div>
      </section>

      {/* 2. CONTACT DETAILS & WORKING CONTACT FORM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact Info (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C8A45D] font-medium block mb-2">
                Concierge Desk
              </span>
              <h2 className="font-serif text-3xl font-medium text-white mb-4">
                Get In Touch
              </h2>
              <p className="text-xs sm:text-sm text-[#C7C0B4] font-light leading-relaxed">
                Have a query or feedback? Send us a message using the form or visit us using the map below.
              </p>
            </div>

            {/* Information Cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 bg-[#12100E] rounded-sm border border-white/10">
                <div className="p-3 rounded-xl bg-[#C8A45D]/10 text-[#E6DDD0] border border-[#C8A45D]/30 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-sm">Restaurant Location</h4>
                  <p className="text-xs text-[#C7C0B4] mt-1 font-light leading-relaxed">
                    Ginger Cafe &amp; Kitchen
                  </p>
                  <a
                    href="https://maps.app.goo.gl/rVfBgUED8go3JYMRA?g_st=aw"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-xs text-[#C8A45D] hover:underline mt-1"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-[#12100E] rounded-sm border border-white/10">
                <div className="p-3 rounded-xl bg-[#C8A45D]/10 text-[#E6DDD0] border border-[#C8A45D]/30 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-sm">Dining Hours</h4>
                  <p className="text-xs text-[#C7C0B4] mt-1 font-light">
                    Mon - Thu: 11:00 AM - 11:30 PM <br />
                    Fri - Sun: 11:00 AM - 01:00 AM (Late Night)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#12100E] rounded-sm border border-white/10 p-8 sm:p-10 shadow-xl">
            <h3 className="font-serif text-2xl font-medium text-white mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs text-[#C7C0B4] mb-6 font-light">
              Fill in the form below and our guest hospitality team will respond within 2-4 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {status.success && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{status.success}</span>
                </div>
              )}

              {status.error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs">
                  {status.error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Roy"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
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
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ananya@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="e.g. Feedback, Table Query, Birthday Arrangement"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl py-2.5 px-3.5 text-xs sm:text-sm text-white focus:border-[#C8A45D]/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Your Message *
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Write your message or inquiry here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#171411] border border-white/10 rounded-xl p-3.5 text-xs sm:text-sm text-white placeholder-[#8F877C] focus:border-[#C8A45D]/50 focus:outline-none"
                ></textarea>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full py-3"
                loading={status.loading}
                icon={Send}
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* 3. GOOGLE MAPS EMBED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm overflow-hidden border border-white/10 shadow-2xl relative">
          <iframe
            title="Ginger Cafe & Kitchen Google Maps Location"
            src="https://maps.google.com/maps?q=Ginger+Cafe+%26+Kitchen,@28.5603042,77.4415886&z=17&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <a
            href="https://maps.app.goo.gl/rVfBgUED8go3JYMRA?g_st=aw"
            target="_blank"
            rel="noreferrer"
            className="absolute top-4 right-4 bg-black/85 hover:bg-black backdrop-blur-md px-4 py-2 rounded-sm border border-[#C8A45D]/50 text-xs text-white flex items-center gap-2 transition-colors"
          >
            <MapPin className="w-4 h-4 text-[#C8A45D]" />
            <span>Open Directions</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
