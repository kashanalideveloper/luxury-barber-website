'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Scissors, Star, Calendar, Phone, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import { SERVICES, BARBERS, GALLERY, TESTIMONIALS } from '@/data/barberData';
import { openWhatsAppDirect } from '@/utils/whatsapp';

export default function Home() {
  const featuredServices = SERVICES.filter((s) => s.popular).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#080808] px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1920&auto=format&fit=crop"
            alt="Luxury Barbershop Interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-8 py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A45C]/40 bg-[#111111]/80 backdrop-blur-md text-[#C9A45C] text-xs uppercase tracking-[0.2em]">
            <Scissors className="w-3.5 h-3.5" />
            <span>The Pinnacle of Masculine Grooming</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F5F2EB] leading-[1.1]">
            Your Style. Your Signature. <br />
            <span className="text-[#C9A45C] italic">Our Craft.</span>
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-[#999999] leading-relaxed">
            Step into a sanctuary of timeless elegance and precision craftsmanship. Uncompromising standards of grooming tailored for the modern gentleman.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/booking"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-[#E5C78A] transition-all shadow-xl shadow-[#C9A45C]/20"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
            <button
              onClick={() => openWhatsAppDirect()}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-[#C9A45C]/60 text-[#C9A45C] font-bold uppercase tracking-widest text-xs rounded hover:bg-[#C9A45C]/10 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Concierge</span>
            </button>
          </div>
        </div>
      </section>

      {/* Brand Introduction / Stats */}
      <section className="py-20 bg-[#0c0c0c] border-y border-[#C9A45C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold">
                Bespoke Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB] leading-tight">
                Tradition Meets Modern Refinement
              </h2>
              <p className="text-[#999999] text-base leading-relaxed">
                Founded on the principles of old-world barbershop culture and contemporary styling artistry, The Gentlemen&apos;s Club provides an exclusive retreat for gentlemen who value precision, luxury, and authentic personal care.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-zinc-900">
                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C9A45C] block">18+</span>
                  <span className="text-xs uppercase tracking-widest text-[#999999]">Years Expertise</span>
                </div>
                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C9A45C] block">4.9</span>
                  <span className="text-xs uppercase tracking-widest text-[#999999]">Client Rating</span>
                </div>
                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C9A45C] block">100%</span>
                  <span className="text-xs uppercase tracking-widest text-[#999999]">Satisfaction</span>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] sm:h-[450px] rounded-lg overflow-hidden border border-[#C9A45C]/20 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop"
                alt="Barber grooming a client"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-2">
                Exquisite Offerings
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB]">
                Signature Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C9A45C] hover:text-[#E5C78A] font-semibold transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="bg-[#111111] rounded-lg border border-[#C9A45C]/20 overflow-hidden group hover:border-[#C9A45C]/60 transition-all duration-300 flex flex-col justify-between shadow-xl"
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
                      href="/booking"
                      className="text-xs uppercase tracking-wider font-bold text-[#C9A45C] hover:text-[#E5C78A] flex items-center gap-1.5"
                    >
                      <span>Book Slot</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => openWhatsAppDirect(`Hello, I would like to book "${service.name}" ($${service.price}). Please let me know available times.`)}
                      className="text-xs uppercase tracking-wider font-semibold text-[#25D366] hover:underline"
                    >
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#0c0c0c] border-t border-[#C9A45C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-2">
              Uncompromising Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB]">
              The Gentleman&apos;s Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#111111] rounded-lg border border-[#C9A45C]/20 flex flex-col gap-4 text-center items-center">
              <div className="w-14 h-14 rounded-full bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C]">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">Master Artisans</h3>
              <p className="text-sm text-[#999999] leading-relaxed">
                Our barbers are internationally trained masters specializing in classic scissor cutting, skin fades, and traditional straight razor shaves.
              </p>
            </div>

            <div className="p-8 bg-[#111111] rounded-lg border border-[#C9A45C]/20 flex flex-col gap-4 text-center items-center">
              <div className="w-14 h-14 rounded-full bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">Premium Products</h3>
              <p className="text-sm text-[#999999] leading-relaxed">
                We use exclusively curated organic botanical oils, soothing balms, and luxury hair tonics designed for superior skin and hair health.
              </p>
            </div>

            <div className="p-8 bg-[#111111] rounded-lg border border-[#C9A45C]/20 flex flex-col gap-4 text-center items-center">
              <div className="w-14 h-14 rounded-full bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C]">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">Refined Atmosphere</h3>
              <p className="text-sm text-[#999999] leading-relaxed">
                Relax in sophisticated ambiance with complimentary fine whiskey, craft espresso, and dedicated time for your personal rejuvenation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Master Barbers Preview */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-2">
                Expert Hands
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB]">
                Meet Our Master Barbers
              </h2>
            </div>
            <Link
              href="/barbers"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C9A45C] hover:text-[#E5C78A] font-semibold transition-colors"
            >
              <span>View All Barbers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BARBERS.map((barber) => (
              <div
                key={barber.id}
                className="bg-[#111111] rounded-lg border border-[#C9A45C]/20 overflow-hidden group hover:border-[#C9A45C]/60 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={barber.image}
                    alt={barber.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#F5F2EB]">
                      {barber.name}
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-[#C9A45C] font-semibold mb-2">
                      {barber.role}
                    </p>
                    <p className="text-xs text-[#999999] mb-4">
                      {barber.experience}
                    </p>
                  </div>
                  <Link
                    href={`/booking?barber=${barber.id}`}
                    className="w-full py-2.5 bg-[#C9A45C]/10 border border-[#C9A45C]/40 rounded text-xs font-bold uppercase tracking-widest text-[#C9A45C] hover:bg-[#C9A45C] hover:text-black transition-colors text-center block"
                  >
                    Book with {barber.name.split(' ')[0]}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#0c0c0c] border-t border-[#C9A45C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-2">
              Testimonials
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB]">
              Words from Distinguished Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-[#111111] p-8 rounded-lg border border-[#C9A45C]/20 flex flex-col justify-between gap-6 relative shadow-xl"
              >
                <div className="flex gap-1 text-[#C9A45C]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#999999] italic leading-relaxed">
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="pt-4 border-t border-zinc-900 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#F5F2EB]">{t.name}</h4>
                    <span className="text-[11px] text-[#C9A45C] uppercase tracking-wider">{t.service}</span>
                  </div>
                  <span className="text-xs text-[#999999]">{t.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-[#111111] via-[#171717] to-[#111111] border-y border-[#C9A45C]/30 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center gap-6">
          <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold">
            Secure Your Chair
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2EB]">
            Experience the Art of Refined Grooming
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-[#999999]">
            Book your appointment online in seconds or connect instantly with our WhatsApp concierge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/booking"
              className="px-8 py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-[#E5C78A] transition-all shadow-xl shadow-[#C9A45C]/20"
            >
              Book Appointment Now
            </Link>
            <button
              onClick={() => openWhatsAppDirect()}
              className="px-8 py-4 bg-transparent border border-[#C9A45C]/60 text-[#C9A45C] font-bold uppercase tracking-widest text-xs rounded hover:bg-[#C9A45C]/10 transition-all"
            >
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
