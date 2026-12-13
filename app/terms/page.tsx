import React from 'react';

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-[#F5F2EB]">
      <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3 text-center">
        Legal Information
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-12">
        Terms of Service
      </h1>
      
      <div className="bg-[#111111] p-8 sm:p-12 rounded-lg border border-[#C9A45C]/20 space-y-8 text-sm text-[#999999] leading-relaxed">
        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">1. Appointment Bookings & Walk-ins</h3>
          <p>Appointments can be scheduled online or via WhatsApp concierge. While we accommodate walk-ins subject to availability, advance bookings are strongly recommended to guarantee your preferred time and master barber.</p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">2. Cancellation & Rescheduling Policy</h3>
          <p>We kindly request at least 4 hours notice for any appointment cancellations or rescheduling. This ensures our master barbers can accommodate other discerning clients on our waiting list.</p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">3. Code of Conduct</h3>
          <p>The Gentlemen&apos;s Club maintains an environment of refined luxury and mutual respect. We reserve the right to refuse service to anyone violating our standards of conduct.</p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">4. Modifications to Services & Pricing</h3>
          <p>Prices and service offerings are subject to periodic review to maintain our uncompromising standards of quality and luxury.</p>
        </div>
      </div>
    </div>
  );
}
