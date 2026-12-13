'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import { openWhatsAppDirect } from '@/utils/whatsapp';

export default function FloatingWhatsApp() {
  return (
    <button
      onClick={() => openWhatsAppDirect()}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group focus:outline-none cursor-pointer"
      aria-label="Chat on WhatsApp"
      title="Chat with Concierge on WhatsApp"
    >
      <Phone className="w-7 h-7 fill-current" />
      <span className="absolute right-full mr-3 bg-[#111111] text-[#F5F2EB] text-xs font-semibold px-3 py-1.5 rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-[#C9A45C]/30 pointer-events-none">
        Chat with Concierge
      </span>
    </button>
  );
}
