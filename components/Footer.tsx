'use client';

import React from 'react';
import Link from 'next/link';
import { Scissors, Phone, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { openWhatsAppDirect } from '@/utils/whatsapp';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#C9A45C]/20 text-[#F5F2EB] pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="shrink-0 w-10 h-10 min-w-[40px] min-h-[40px] rounded-full border border-[#C9A45C] flex items-center justify-center bg-[#111111] text-[#C9A45C]">
                <Scissors className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-xs sm:text-sm font-bold tracking-widest text-[#F5F2EB] block leading-tight mb-0.5">
                  THE GENTLEMEN&apos;S CLUB
                </span>
                <span className="text-[8px] sm:text-[9px] tracking-[0.25em] text-[#C9A45C] uppercase block leading-tight">
                  Luxury Barbershop
                </span>
              </div>
            </div>
            <p className="text-sm text-[#999999] leading-relaxed">
              Your Style. Your Signature. Our Craft. Uncompromising standards of grooming, relaxation, and refined masculine elegance.
            </p>
            <div className="flex items-center gap-4 text-[#C9A45C]">
              <a href="#instagram" className="w-9 h-9 rounded-full bg-[#111111] border border-[#C9A45C]/30 flex items-center justify-center hover:bg-[#C9A45C] hover:text-black transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-9 h-9 rounded-full bg-[#111111] border border-[#C9A45C]/30 flex items-center justify-center hover:bg-[#C9A45C] hover:text-black transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="w-9 h-9 rounded-full bg-[#111111] border border-[#C9A45C]/30 flex items-center justify-center hover:bg-[#C9A45C] hover:text-black transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#C9A45C] tracking-wide mb-6">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#999999]">
              <li><Link href="/" className="hover:text-[#C9A45C] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#C9A45C] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#C9A45C] transition-colors">Services & Pricing</Link></li>
              <li><Link href="/barbers" className="hover:text-[#C9A45C] transition-colors">Our Master Barbers</Link></li>
              <li><Link href="/gallery" className="hover:text-[#C9A45C] transition-colors">Portfolio Gallery</Link></li>
              <li><Link href="/booking" className="hover:text-[#C9A45C] transition-colors">Online Booking</Link></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#C9A45C] tracking-wide mb-6">
              Hours of Craft
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#999999]">
              <li className="flex justify-between border-b border-zinc-900 pb-2">
                <span>Monday – Friday</span>
                <span className="text-[#F5F2EB]">09:00 AM – 08:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-zinc-900 pb-2">
                <span>Saturday</span>
                <span className="text-[#F5F2EB]">08:30 AM – 07:00 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span className="text-[#C9A45C]">10:00 AM – 05:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#C9A45C] tracking-wide mb-6">
              Sanctuary Location
            </h3>
            <ul className="flex flex-col gap-4 text-sm text-[#999999]">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                <span>742 Evergreen Terrace, Suite 100, Luxury District, Beverly Hills, CA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C9A45C] shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <button
                  onClick={() => openWhatsAppDirect()}
                  className="w-full mt-2 py-3 px-4 bg-[#C9A45C]/10 border border-[#C9A45C]/40 rounded text-xs font-bold uppercase tracking-widest text-[#C9A45C] hover:bg-[#C9A45C] hover:text-black transition-colors cursor-pointer"
                >
                  WhatsApp Concierge
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-[#999999] gap-4">
          <p>© 2026 THE GENTLEMEN&apos;S CLUB. All Rights Reserved. Frontend Prototype.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[#C9A45C] transition-colors cursor-pointer">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#C9A45C] transition-colors cursor-pointer">Terms of Service</Link>
            <Link href="/contact" className="hover:text-[#C9A45C] transition-colors cursor-pointer">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
