'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES, Service } from '@/data/barberData';
import { openWhatsAppDirect } from '@/utils/whatsapp';
import { Calendar, Phone, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'haircuts', name: 'Haircuts' },
    { id: 'shaves', name: 'Shaves' },
    { id: 'grooming', name: 'Grooming & Care' },
    { id: 'packages', name: 'Exclusive Packages' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen py-12">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3">
          Menu of Excellence
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-6">
          Grooming Services & Rituals
        </h1>
        <p className="max-w-2xl mx-auto text-[#999999] text-base leading-relaxed">
          From classic scissor cuts to traditional straight razor shaves, explore our comprehensive menu crafted for the distinguished gentleman.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#C9A45C] text-black shadow-lg shadow-[#C9A45C]/20'
                  : 'bg-[#111111] border border-[#C9A45C]/30 text-[#F5F2EB] hover:border-[#C9A45C]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-[#111111] rounded-lg border border-[#C9A45C]/20 overflow-hidden flex flex-col justify-between group hover:border-[#C9A45C]/60 transition-all shadow-xl"
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-[#080808]/90 border border-[#C9A45C]/40 px-3 py-1 rounded text-xs font-bold text-[#C9A45C]">
                  ${service.price}
                </div>
                {service.popular && (
                  <div className="absolute top-4 left-4 bg-[#C9A45C] text-black px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between gap-6">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#C9A45C] mb-2 font-medium">
                    {service.duration} Session
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-3">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#999999] leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-zinc-900">
                  <Link
                    href={`/booking?service=${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#C9A45C] hover:text-[#E5C78A]"
                  >
                    <span>Book Slot</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => openWhatsAppDirect(`Hello, I would like to book "${service.name}" ($${service.price}). Please let me know available times.`)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#25D366] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
