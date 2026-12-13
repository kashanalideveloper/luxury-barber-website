'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BARBERS } from '@/data/barberData';
import { openWhatsAppDirect } from '@/utils/whatsapp';

export default function BarbersPage() {
  return (
    <div className="flex flex-col min-h-screen py-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BARBERS.map((barber) => (
            <div
              key={barber.id}
              className="bg-[#111111] rounded-lg border border-[#C9A45C]/20 overflow-hidden group hover:border-[#C9A45C]/60 transition-all duration-300 flex flex-col shadow-2xl"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-1">
                    {barber.name}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#C9A45C] font-semibold mb-3">
                    {barber.role}
                  </p>
                  <p className="text-xs text-[#999999] leading-relaxed mb-4">
                    {barber.bio}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {barber.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-zinc-900 border border-zinc-800 text-[#F5F2EB] px-2 py-0.5 rounded"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-zinc-900">
                  <Link
                    href={`/booking?barber=${barber.id}`}
                    className="flex-1 py-2.5 bg-[#C9A45C] text-black text-center text-[11px] font-bold uppercase tracking-widest rounded hover:bg-[#E5C78A] transition-colors cursor-pointer"
                  >
                    Book Chair
                  </Link>
                  <button
                    onClick={() => openWhatsAppDirect(`Hello, I would like to book an appointment with ${barber.name}. Please let me know their availability.`)}
                    className="py-2.5 px-3 bg-transparent border border-[#C9A45C]/40 text-[#C9A45C] text-[11px] font-semibold uppercase tracking-wider rounded hover:bg-[#C9A45C]/10 transition-colors cursor-pointer"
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
