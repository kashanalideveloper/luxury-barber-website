'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SERVICES, BARBERS, Service, Barber } from '@/data/barberData';
import { openWhatsAppBooking } from '@/utils/whatsapp';
import { Scissors, Calendar as CalendarIcon, Clock, User, CheckCircle, ArrowRight, ArrowLeft, Phone } from 'lucide-react';

function BookingContent() {
  const searchParams = useSearchParams();
  const preselectedServiceId = searchParams.get('service');
  const preselectedBarberId = searchParams.get('barber');

  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<Service | null>(
    SERVICES.find((s) => s.id === preselectedServiceId) || SERVICES[0]
  );
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(
    BARBERS.find((b) => b.id === preselectedBarberId) || BARBERS[0]
  );
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-15');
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

  const handleNext = () => {
    if (step === 5) {
      if (!customerName.trim() || !customerPhone.trim()) {
        setFormError('Please enter your full name and phone number.');
        return;
      }
      setFormError('');
    }
    setStep((prev) => Math.min(prev + 1, 6));
  };

  const handlePrev = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleWhatsAppSubmit = () => {
    if (!selectedService || !selectedBarber) return;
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
    <div className="flex flex-col min-h-screen py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center py-8">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-2">
          Concierge Reservation
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB]">
          Online Booking Experience
        </h1>
        <p className="text-sm text-[#999999] mt-2">
          Select your service, master barber, appointment time, and connect instantly via WhatsApp.
        </p>
      </div>

      {/* Progress Steps */}
      {!isConfirmed && (
        <div className="grid grid-cols-6 gap-2 mb-10">
          {[1, 2, 3, 4, 5, 6].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                step >= s ? 'bg-[#C9A45C]' : 'bg-zinc-800'
              }`}
            />
          ))}
        </div>
      )}

      {/* Main Card */}
      <div className="bg-[#111111] p-8 sm:p-12 rounded-lg border border-[#C9A45C]/30 shadow-2xl">
        {!isConfirmed ? (
          <>
            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="flex flex-col gap-6">
                <h2 className="font-serif text-2xl font-bold text-[#F5F2EB] flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-[#C9A45C]" />
                  <span>1. Select Your Service</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`p-5 rounded-lg border cursor-pointer transition-all flex flex-col justify-between gap-4 ${
                        selectedService?.id === service.id
                          ? 'border-[#C9A45C] bg-[#C9A45C]/10 shadow-lg'
                          : 'border-zinc-800 bg-[#0c0c0c] hover:border-[#C9A45C]/50'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-lg font-bold text-[#F5F2EB]">{service.name}</h3>
                        <span className="text-[#C9A45C] font-bold">${service.price}</span>
                      </div>
                      <p className="text-xs text-[#999999]">{service.description}</p>
                      <span className="text-[11px] text-[#C9A45C] uppercase tracking-wider">{service.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Barber */}
            {step === 2 && (
              <div className="flex flex-col gap-6">
                <h2 className="font-serif text-2xl font-bold text-[#F5F2EB] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#C9A45C]" />
                  <span>2. Select Your Master Barber</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BARBERS.map((barber) => (
                    <div
                      key={barber.id}
                      onClick={() => setSelectedBarber(barber)}
                      className={`p-5 rounded-lg border cursor-pointer transition-all flex items-center gap-4 ${
                        selectedBarber?.id === barber.id
                          ? 'border-[#C9A45C] bg-[#C9A45C]/10 shadow-lg'
                          : 'border-zinc-800 bg-[#0c0c0c] hover:border-[#C9A45C]/50'
                      }`}
                    >
                      <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#C9A45C]/40">
                        <img src={barber.image} alt={barber.name} className="object-cover w-full h-full" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#F5F2EB]">{barber.name}</h3>
                        <p className="text-xs text-[#C9A45C] uppercase tracking-wider">{barber.role}</p>
                        <p className="text-[11px] text-[#999999] mt-1">{barber.experience}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Select Date */}
            {step === 3 && (
              <div className="flex flex-col gap-6">
                <h2 className="font-serif text-2xl font-bold text-[#F5F2EB] flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-[#C9A45C]" />
                  <span>3. Select Appointment Date</span>
                </h2>
                <p className="text-xs text-[#999999]">Choose your preferred date (Demo availability):</p>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                />
              </div>
            )}

            {/* Step 4: Select Time */}
            {step === 4 && (
              <div className="flex flex-col gap-6">
                <h2 className="font-serif text-2xl font-bold text-[#F5F2EB] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#C9A45C]" />
                  <span>4. Select Available Time Slot</span>
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 rounded text-xs uppercase tracking-wider font-semibold border transition-all ${
                        selectedTime === time
                          ? 'border-[#C9A45C] bg-[#C9A45C] text-black font-bold'
                          : 'border-zinc-800 bg-[#0c0c0c] text-[#F5F2EB] hover:border-[#C9A45C]/50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Customer Details */}
            {step === 5 && (
              <div className="flex flex-col gap-6">
                <h2 className="font-serif text-2xl font-bold text-[#F5F2EB] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#C9A45C]" />
                  <span>5. Your Contact Information</span>
                </h2>
                {formError && (
                  <p className="text-xs text-red-400 bg-red-950/30 border border-red-900/50 p-3 rounded">{formError}</p>
                )}
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#999999] mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Arthur Pendelton"
                      className="w-full bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#999999] mb-2">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. +1 (555) 987-6543"
                      className="w-full bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#999999] mb-2">Additional Notes / Requests (Optional)</label>
                    <textarea
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      placeholder="e.g. Low skin fade, prefer espresso upon arrival"
                      rows={3}
                      className="w-full bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Review & Send WhatsApp */}
            {step === 6 && (
              <div className="flex flex-col gap-6">
                <h2 className="font-serif text-2xl font-bold text-[#F5F2EB]">
                  6. Review Your Reservation
                </h2>
                <div className="bg-[#0c0c0c] p-6 rounded-lg border border-zinc-800 flex flex-col gap-4">
                  <div className="flex justify-between border-b border-zinc-900 pb-3">
                    <span className="text-xs text-[#999999] uppercase">Service</span>
                    <span className="font-serif font-bold text-[#F5F2EB]">{selectedService?.name} (${selectedService?.price})</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-3">
                    <span className="text-xs text-[#999999] uppercase">Master Barber</span>
                    <span className="font-serif font-bold text-[#F5F2EB]">{selectedBarber?.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-3">
                    <span className="text-xs text-[#999999] uppercase">Date & Time</span>
                    <span className="font-serif font-bold text-[#C9A45C]">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-3">
                    <span className="text-xs text-[#999999] uppercase">Client Name</span>
                    <span className="font-serif font-bold text-[#F5F2EB]">{customerName}</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-xs text-[#999999] uppercase">Phone</span>
                    <span className="font-serif font-bold text-[#F5F2EB]">{customerPhone}</span>
                  </div>
                  {customerNotes && (
                    <div className="flex justify-between pt-3 border-t border-zinc-900">
                      <span className="text-xs text-[#999999] uppercase">Notes</span>
                      <span className="text-xs text-[#F5F2EB] italic">{customerNotes}</span>
                    </div>
                  )}
                </div>
                <div className="bg-[#25D366]/10 border border-[#25D366]/30 p-4 rounded text-xs text-[#F5F2EB] leading-relaxed">
                  ℹ️ *Note:* Clicking below will open WhatsApp with your pre-filled reservation details. Please review and press Send to submit your request to our concierge.
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-8 mt-8 border-t border-zinc-900">
              {step > 1 ? (
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-2 px-6 py-3 border border-zinc-800 rounded text-xs uppercase tracking-widest text-[#999999] hover:text-[#F5F2EB]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : <div />}

              {step < 6 ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-8 py-3 bg-[#C9A45C] text-black font-bold text-xs uppercase tracking-widest rounded hover:bg-[#E5C78A]"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleWhatsAppSubmit}
                  className="flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-bold text-xs uppercase tracking-widest rounded hover:bg-[#20ba5a] shadow-xl"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Send via WhatsApp</span>
                </button>
              )}
            </div>
          </>
        ) : (
          /* Confirmation Screen */
          <div className="flex flex-col items-center text-center gap-6 py-8">
            <div className="w-16 h-16 rounded-full bg-[#25D366]/20 border border-[#25D366]/50 flex items-center justify-center text-[#25D366]">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#F5F2EB]">
              WhatsApp Concierge Opened
            </h2>
            <p className="max-w-md text-sm text-[#999999] leading-relaxed">
              Your pre-filled booking details have been generated for WhatsApp. Please press <strong className="text-white">Send</strong> in WhatsApp to finalize your appointment request with our team.
            </p>
            <button
              onClick={() => {
                setIsConfirmed(false);
                setStep(1);
              }}
              className="mt-4 px-6 py-3 bg-[#C9A45C] text-black text-xs font-bold uppercase tracking-widest rounded hover:bg-[#E5C78A]"
            >
              Make Another Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="text-center py-24 text-[#C9A45C]">Loading Booking Experience...</div>}>
      <BookingContent />
    </Suspense>
  );
}
