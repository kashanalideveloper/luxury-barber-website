import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Scissors, Award, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen py-12">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3">
          Our Heritage & Philosophy
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-6">
          Crafting Elegance Since 2008
        </h1>
        <p className="max-w-2xl mx-auto text-[#999999] text-base leading-relaxed">
          The Gentlemen&apos;s Club was established with a singular vision: to revive the classic traditions of master barbershop craftsmanship within an environment of uncompromised luxury and modern relaxation.
        </p>
      </section>

      {/* Story Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[350px] sm:h-[390px] rounded-lg overflow-hidden border border-[#C9A45C]/30 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop"
              alt="Barbershop interior"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F2EB]">
              Uncompromising Standards & Attention to Detail
            </h2>
            <p className="text-[#999999] text-sm leading-relaxed">
              Every detail at The Gentlemen&apos;s Club has been thoughtfully curated for the discerning client. From bespoke leather chairs and custom walnut stations to our signature hot towel treatments and fine whiskey collection.
            </p>
            <p className="text-[#999999] text-sm leading-relaxed">
              We believe grooming is not merely a routine, but an essential ritual of self-respect and masculine refinement. Our master barbers combine decades of international experience with tailored consultations to deliver perfection every single time.
            </p>
            <div className="pt-4">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-[#C9A45C] text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-[#E5C78A] transition-all shadow-lg"
              >
                Experience Our Craft
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#0c0c0c] border-y border-[#C9A45C]/10 py-20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-2">
              Our Pillars
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB]">
              What Defines Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#111111] p-8 rounded-lg border border-[#C9A45C]/20 flex flex-col gap-4">
              <div className="w-12 h-12 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C]">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">Mastery & Precision</h3>
              <p className="text-sm text-[#999999] leading-relaxed">
                Rigorous training, flawless technique, and meticulous precision define every haircut and hot towel shave we perform.
              </p>
            </div>

            <div className="bg-[#111111] p-8 rounded-lg border border-[#C9A45C]/20 flex flex-col gap-4">
              <div className="w-12 h-12 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">Authentic Luxury</h3>
              <p className="text-sm text-[#999999] leading-relaxed">
                An exclusive sanctuary where you can unwind, enjoy premium refreshments, and disconnect from the rush of daily life.
              </p>
            </div>

            <div className="bg-[#111111] p-8 rounded-lg border border-[#C9A45C]/20 flex flex-col gap-4">
              <div className="w-12 h-12 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C]">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">Personalized Care</h3>
              <p className="text-sm text-[#999999] leading-relaxed">
                Tailored grooming consultations ensuring your hairstyle and beard design complement your professional and personal style.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
