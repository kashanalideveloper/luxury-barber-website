'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BARBERS } from '@/data/barberData';
import { Calendar, Phone, Award } from 'lucide-react';
import { openWhatsAppDirect } from '@/utils/whatsapp';

export default function BarbersPage() {
  return (
    <div className="flex flex-col min-h-screen py-12">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3">
          Master Craftsmen
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-6">
          Meet Our Expert Barbers
        </h1>
        <p className="max-w-2xl mx-auto text-[#999999] text-base leading-relaxed">
          Trained in the finest international traditions, our master barbers bring decades of artistry, precision, and dedication to your chair.
        </p>
      </section>

      {/* Barbers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BARBERS.map((barber) => (
            <div
              key={barber.id}
              className="bg-[#111111] rounded-lg border border-[#C9A45C]/20 overflow-hidden flex flex-col sm:flex-row group hover:border-[#C9A45C]/60 transition-all shadow-xl"
            >
              <div className="relative sm:w-1/2 h-80 sm:h-auto">
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 sm:w-1/2 flex flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/30 text-[#C9A45C] text-xs font-semibold mb-3">
                    <Award className="w-3.5 h-3.5" />
                    <span>{barber.experience}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#F5F2EB] mb-1">
                    {barber.name}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#C9A45C] font-semibold mb-4">
                    {barber.role}
                  </p>
                  <p className="text-sm text-[#999999] leading-relaxed mb-6">
                    {barber.bio}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {barber.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] bg-zinc-900 border border-zinc-800 text-[#F5F2EB] px-2.5 py-1 rounded"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-zinc-900">
                  <Link
                    href={`/booking?barber=${barber.id}`}
                    className="flex-1 py-3 bg-[#C9A45C] text-black text-center text-xs font-bold uppercase tracking-widest rounded hover:bg-[#E5C78A] transition-colors"
                  >
                    Book Chair
                  </Link>
                  <button
                    onClick={() => openWhatsAppDirect(`Hello, I would like to book an appointment with ${barber.name}. Please let me know their availability.`)}
                    className="py-3 px-4 bg-transparent border border-[#C9A45C]/40 text-[#C9A45C] text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#C9A45C]/10 transition-colors"
                  >
                    WhatsApp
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
