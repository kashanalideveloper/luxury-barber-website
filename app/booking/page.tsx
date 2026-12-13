'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SERVICES, BARBERS, Service, Barber } from '@/data/barberData';
import { openWhatsAppBooking } from '@/utils/whatsapp';
import { Scissors, Phone, CheckCircle } from 'lucide-react';

function BookingContent() {
  const searchParams = useSearchParams();
  const preselectedServiceId = searchParams.get('service');
  const preselectedBarberId = searchParams.get('barber');

  const [selectedService, setSelectedService] = useState<Service>(
    SERVICES.find((s) => s.id === preselectedServiceId) || SERVICES[0]
  );
  const [selectedBarber, setSelectedBarber] = useState<Barber>(
    BARBERS.find((b) => b.id === preselectedBarberId) || BARBERS[0]
  );
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerNotes, setCustomerNotes] = useState<string>('');
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:30 PM', '02:30 PM', '03:30 PM', '05:00 PM', '06:30 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your full name and phone number.');
      return;
    }
    setFormError('');
    openWhatsAppBooking({
      serviceName: selectedService.name,
      barberName: selectedBarber.name,
      date: selectedDate,
      time: selectedTime,
      customerName,
      customerPhone,
      notes: customerNotes,
    });
    setIsConfirmed(true);
  };

  return (
    <div className="flex flex-col min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-2">
          Concierge Reservation
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-3">
          Book Your Appointment
        </h1>
        <p className="text-sm text-[#999999] max-w-xl mx-auto">
          Choose your preferred service, master barber, date and time, and confirm instantly via WhatsApp.
        </p>
      </div>

      <div className="bg-[#111111] p-8 sm:p-12 rounded-lg border border-[#C9A45C]/30 shadow-2xl">
        {!isConfirmed ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {/* 1. Service Selection */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#C9A45C] font-bold mb-3">
                1. Select Service
              </label>
              <select
                value={selectedService.id}
                onChange={(e) => {
                  const s = SERVICES.find((item) => item.id === e.target.value);
                  if (s) setSelectedService(s);
                }}
                className="w-full bg-[#080808] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none cursor-pointer"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — ${s.price} ({s.duration})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Barber Selection */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#C9A45C] font-bold mb-3">
                2. Select Master Barber
              </label>
              <select
                value={selectedBarber.id}
                onChange={(e) => {
                  const b = BARBERS.find((item) => item.id === e.target.value);
                  if (b) setSelectedBarber(b);
                }}
                className="w-full bg-[#080808] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none cursor-pointer"
              >
                {BARBERS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.role})
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#C9A45C] font-bold mb-3">
                  3. Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-[#080808] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none cursor-pointer"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#C9A45C] font-bold mb-3">
                  4. Select Time Slot
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full bg-[#080808] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none cursor-pointer"
                >
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#C9A45C] font-bold mb-3">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Charles Sterling"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#080808] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#C9A45C] font-bold mb-3">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-[#080808] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#C9A45C] font-bold mb-3">
                Additional Notes (Optional)
              </label>
              <textarea
                placeholder="Specific requests or preferences..."
                rows={3}
                value={customerNotes}
                onChange={(e) => setCustomerNotes(e.target.value)}
                className="w-full bg-[#080808] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none resize-none"
              />
            </div>

            {formError && (
              <p className="text-red-500 text-xs font-semibold">{formError}</p>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-[#E5C78A] transition-all shadow-xl shadow-[#C9A45C]/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Confirm & Send via WhatsApp</span>
            </button>
          </form>
        ) : (
          <div className="text-center py-12 flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[#25D366]/20 border border-[#25D366] flex items-center justify-center text-[#25D366]">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#F5F2EB]">Booking Request Ready!</h2>
            <p className="text-sm text-[#999999] max-w-md">
              Your pre-filled WhatsApp message has been generated. Send it to our concierge to finalize your appointment.
            </p>
            <button
              onClick={() => setIsConfirmed(false)}
              className="px-6 py-3 bg-[#C9A45C] text-black text-xs font-bold uppercase tracking-widest rounded hover:bg-[#E5C78A] cursor-pointer"
            >
              Book Another Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-[#999999]">Loading booking...</div>}>
      <BookingContent />
    </Suspense>
  );
}
