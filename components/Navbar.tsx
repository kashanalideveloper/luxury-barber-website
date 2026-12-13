'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Scissors, Menu, X, Phone, Calendar } from 'lucide-react';
import { openWhatsAppDirect } from '@/utils/whatsapp';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Our Barbers', href: '/barbers' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Contact', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080808]/98 backdrop-blur-md py-4 shadow-2xl'
          : 'bg-gradient-to-b from-[#080808]/90 via-[#080808]/50 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex lg:grid lg:grid-cols-3 items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 justify-start">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#C9A45C] flex items-center justify-center bg-[#111111] text-[#C9A45C] group-hover:bg-[#C9A45C] group-hover:text-black transition-colors shrink-0">
            <Scissors className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <span className="font-serif text-xs sm:text-sm font-bold tracking-widest text-[#F5F2EB] block whitespace-nowrap">
              THE GENTLEMEN&apos;S CLUB
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-[#C9A45C] uppercase block whitespace-nowrap">
              Luxury Barbershop
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[11px] xl:text-xs uppercase tracking-widest transition-colors font-medium whitespace-nowrap cursor-pointer ${
                  isActive ? 'text-[#C9A45C] font-semibold underline underline-offset-4' : 'text-[#F5F2EB]/80 hover:text-[#C9A45C]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons & Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-3">
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => openWhatsAppDirect()}
              className="flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-wider font-semibold border border-[#C9A45C]/40 rounded text-[#C9A45C] hover:bg-[#C9A45C]/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">WhatsApp</span>
            </button>
            <Link
              href="/booking"
              className="flex items-center gap-1.5 px-4 py-2 text-[11px] uppercase tracking-wider font-bold bg-[#C9A45C] text-black rounded hover:bg-[#E5C78A] transition-colors shadow-lg shadow-[#C9A45C]/20 whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-[#F5F2EB] p-2 focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            <Menu className="w-6 h-6 text-[#C9A45C]" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Fullscreen Overlay from Right with Fade-in & Slide-in */}
      <div
        className={`lg:hidden fixed inset-0 z-[100] h-screen w-screen bg-[#080808] backdrop-blur-2xl transition-all duration-300 ease-in-out flex flex-col justify-between px-6 py-8 overflow-y-auto ${
          mobileMenuOpen ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#C9A45C] flex items-center justify-center bg-[#111111] text-[#C9A45C]">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-widest text-[#F5F2EB] block">
                THE GENTLEMEN&apos;S CLUB
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#C9A45C] uppercase block">
                Luxury Barbershop
              </span>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#C9A45C] p-2 focus:outline-none hover:rotate-90 transition-transform duration-300 cursor-pointer"
            aria-label="Close Menu"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        <div className="flex flex-col gap-5 my-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl sm:text-3xl tracking-wider text-[#F5F2EB] hover:text-[#C9A45C] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-6 border-t border-zinc-800">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openWhatsAppDirect();
            }}
            className="flex items-center justify-center gap-2 px-4 py-3.5 text-xs uppercase tracking-widest font-semibold border border-[#C9A45C]/50 rounded text-[#C9A45C] hover:bg-[#C9A45C]/10 cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            <span>WhatsApp Concierge</span>
          </button>
          <Link
            href="/booking"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 px-4 py-3.5 text-xs uppercase tracking-widest font-bold bg-[#C9A45C] text-black rounded hover:bg-[#E5C78A]"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
