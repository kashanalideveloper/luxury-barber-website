'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GALLERY } from '@/data/barberData';

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filters = [
    { id: 'all', name: 'All Styles' },
    { id: 'haircut', name: 'Haircuts' },
    { id: 'beard', name: 'Beard Sculpting' },
    { id: 'shave', name: 'Hot Shaves' },
    { id: 'styling', name: 'Styling' },
  ];

  const filteredGallery = activeFilter === 'all'
    ? GALLERY
    : GALLERY.filter((item) => item.category === activeFilter);

  return (
    <div className="flex flex-col min-h-screen py-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3">
          Visual Portfolio
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-6">
          The Gallery of Craftsmanship
        </h1>
        <p className="max-w-2xl mx-auto text-[#999999] text-base leading-relaxed mb-10">
          Explore a showcase of our finest precision cuts, structured beard trims, and traditional hot towel shaves crafted by our master barbers.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-[#C9A45C] text-black shadow-lg shadow-[#C9A45C]/30 font-bold'
                  : 'bg-[#111111] border border-[#C9A45C]/40 text-[#F5F2EB] hover:border-[#C9A45C] hover:bg-[#1a1a1a]'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="bg-[#111111] rounded-lg border border-[#C9A45C]/20 overflow-hidden group relative shadow-2xl hover:border-[#C9A45C]/60 transition-all"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1.5">
                  <span className="text-[11px] uppercase tracking-widest text-[#C9A45C] font-semibold">
                    Barber: {item.barber}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
