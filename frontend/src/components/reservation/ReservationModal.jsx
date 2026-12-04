import React, { useState } from 'react';
import { X, Calendar, Clock, Users, CheckCircle2, Utensils, Phone, Mail, User, Sparkles } from 'lucide-react';
import { reservationApi } from '../../services/api';
import Button from '../common/Button';

const ReservationModal = ({ isOpen, onClose, initialDish = '' }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    reservationDate: new Date().toISOString().split('T')[0],
    reservationTime: '19:30',
    guests: 2,
    seatingPreference: 'No Preference',
    specialRequests: initialDish ? `Interested in trying: ${initialDish}` : ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingResult, setBookingResult] = useState(null);

  if (!isOpen) return null;

  const today = new Date().toISOString().split('T')[0];

  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30', '22:00', '22:30'
  ];

  const seatingOptions = [
    'No Preference',
    'Main Dining Hall',
    'Outdoor Terrace',
    'Private Dining Lounge',
    'Rooftop Garden'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await reservationApi.create(formData);
      if (res.success && res.data) {
        setBookingResult(res.data);
      } else {
        setError(res.message || 'Failed to submit reservation');
      }
    } catch (err) {
      setError(err.message || 'Could not connect to reservation server');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setBookingResult(null);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-[#15110C] rounded-2xl border border-[#55401C] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9),0_0_30px_rgba(217,169,46,0.25)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#55401C]/60 flex items-center justify-between bg-[#1B150F]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D9A92E]/10 border border-[#D9A92E]/30 flex items-center justify-center text-[#D9A92E]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                Reserve Your Table
              </h3>
              <p className="text-xs text-[#C7C0B4]">
                Ginger Cafe • Kitchen | Guaranteed Instant Booking
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-2 text-[#C7C0B4] hover:text-white rounded-full hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {bookingResult ? (
            /* Success Confirmation Card */
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#D9A92E]">
                Booking Request Confirmed
              </span>
              <h4 className="font-serif text-2xl font-bold text-white mt-1 mb-2">
                We Look Forward to Welcoming You!
              </h4>
              <p className="text-xs text-[#C7C0B4] max-w-sm mx-auto mb-6">
                Your reservation has been received. Our concierge team has reserved your spot and sent confirmation to your email.
              </p>

              {/* Reference Card */}
              <div className="bg-[#1C160F] border border-[#D9A92E]/40 rounded-xl p-5 mb-6 text-left max-w-md mx-auto shadow-inner">
                <div className="flex items-center justify-between pb-3 border-b border-[#55401C]/50">
                  <span className="text-xs text-[#C7C0B4]">Booking Reference:</span>
                  <span className="font-mono text-base font-bold text-[#F5D36D] tracking-wider">
                    {bookingResult.bookingReference}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-3 text-xs">
                  <div>
                    <span className="text-[#8F877C] block">Guest Name:</span>
                    <span className="font-medium text-white">{bookingResult.customerName}</span>
                  </div>
                  <div>
                    <span className="text-[#8F877C] block">Party Size:</span>
                    <span className="font-medium text-white">{bookingResult.guests} Guests</span>
                  </div>
                  <div>
                    <span className="text-[#8F877C] block">Date:</span>
                    <span className="font-medium text-white">{bookingResult.reservationDate}</span>
                  </div>
                  <div>
                    <span className="text-[#8F877C] block">Time:</span>
                    <span className="font-medium text-white">{bookingResult.reservationTime}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#8F877C] block">Seating Zone:</span>
                    <span className="font-medium text-[#D9A92E]">{bookingResult.seatingPreference}</span>
                  </div>
                </div>
              </div>

              <Button variant="primary" onClick={resetAndClose}>
                Done
              </Button>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-400 text-xs">
                  {error}
                </div>
              )}

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8F877C] absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#8F877C] focus:border-[#D9A92E] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8F877C] absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#8F877C] focus:border-[#D9A92E] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8F877C] absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#8F877C] focus:border-[#D9A92E] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Date, Time & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={formData.reservationDate}
                    onChange={(e) => setFormData({ ...formData, reservationDate: e.target.value })}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg py-2.5 px-3 text-sm text-white focus:border-[#D9A92E] focus:outline-none transition-colors [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                    Time *
                  </label>
                  <select
                    value={formData.reservationTime}
                    onChange={(e) => setFormData({ ...formData, reservationTime: e.target.value })}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg py-2.5 px-3 text-sm text-white focus:border-[#D9A92E] focus:outline-none transition-colors [color-scheme:dark]"
                  >
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                    Guests *
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg py-2.5 px-3 text-sm text-white focus:border-[#D9A92E] focus:outline-none transition-colors [color-scheme:dark]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Seating Preference */}
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Seating Area Preference
                </label>
                <select
                  value={formData.seatingPreference}
                  onChange={(e) => setFormData({ ...formData, seatingPreference: e.target.value })}
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg py-2.5 px-3 text-sm text-white focus:border-[#D9A92E] focus:outline-none transition-colors [color-scheme:dark]"
                >
                  {seatingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Special Requests / Dietary Notes
                </label>
                <textarea
                  rows="2"
                  placeholder="Anniversary celebration, high chair needed, dietary restrictions..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-lg p-3 text-sm text-white placeholder-[#8F877C] focus:border-[#D9A92E] focus:outline-none transition-colors"
                ></textarea>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  loading={loading}
                >
                  Confirm Table Reservation
                </Button>
                <p className="text-[11px] text-[#8F877C] text-center mt-2.5">
                  No advance payment required. We hold tables for 15 minutes past the reservation time.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationModal;
