'use client';

import React from 'react';
import Link from 'next/link';
import { SERVICES } from '@/data/barberData';
import { Calendar, Phone } from 'lucide-react';
import { openWhatsAppDirect } from '@/utils/whatsapp';

export default function PricingPage() {
  const categories = [
    { id: 'haircuts', name: 'Haircuts & Styling' },
    { id: 'shaves', name: 'Hot Shaves' },
    { id: 'grooming', name: 'Grooming & Treatments' },
    { id: 'packages', name: 'Exclusive Packages' },
  ];

  return (
    <div className="flex flex-col min-h-screen py-12">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3">
          Transparent Investment
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-6">
          Pricing & Menu Card
        </h1>
        <p className="max-w-2xl mx-auto text-[#999999] text-base leading-relaxed">
          Exquisite grooming services tailored for gentlemen who appreciate uncompromised quality and refined personal care.
        </p>
      </section>

      {/* Pricing Sections */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-16">
        {categories.map((cat) => {
          const categoryServices = SERVICES.filter((s) => s.category === cat.id);
          if (categoryServices.length === 0) return null;

          return (
            <div key={cat.id} className="bg-[#111111] p-8 sm:p-12 rounded-lg border border-[#C9A45C]/20 shadow-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#C9A45C] mb-8 pb-4 border-b border-zinc-900 flex items-center justify-between">
                <span>{cat.name}</span>
                <span className="text-xs uppercase tracking-widest text-[#999999] font-sans">Standard Rates</span>
              </h2>

              <div className="flex flex-col gap-8">
                {categoryServices.map((service) => (
                  <div key={service.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-900/60 last:border-0 last:pb-0">
                    <div className="flex flex-col gap-1 max-w-xl">
                      <div className="flex items-center gap-3">
                        <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">{service.name}</h3>
                        {service.popular && (
                          <span className="bg-[#C9A45C] text-black text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#999999] leading-relaxed">{service.description}</p>
                      <span className="text-[11px] text-[#C9A45C] uppercase tracking-wider font-semibold">Duration: {service.duration}</span>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0">
                      <span className="font-serif text-2xl font-bold text-[#C9A45C]">${service.price}</span>
                      <Link
                        href={`/booking?service=${service.id}`}
                        className="px-5 py-2.5 bg-[#C9A45C] text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-[#E5C78A] transition-colors"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <section className="text-center py-16">
        <button
          onClick={() => openWhatsAppDirect()}
          className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-[#C9A45C]/60 text-[#C9A45C] font-bold uppercase tracking-widest text-xs rounded hover:bg-[#C9A45C]/10 transition-all"
        >
          <Phone className="w-4 h-4" />
          <span>Inquire via WhatsApp Concierge</span>
        </button>
      </section>
    </div>
  );
}
