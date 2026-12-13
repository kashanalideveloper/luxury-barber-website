import React from 'react';
import { FAQS } from '@/data/barberData';
import { HelpCircle } from 'lucide-react';

export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen py-12">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3">
          Knowledge Base
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-6">
          Frequently Asked Questions
        </h1>
        <p className="max-w-2xl mx-auto text-[#999999] text-base leading-relaxed">
          Everything you need to know about our grooming rituals, booking policies, and sanctuary experience.
        </p>
      </section>

      {/* FAQ Accordions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        {FAQS.map((faq, idx) => (
          <div
            key={idx}
            className="bg-[#111111] p-8 rounded-lg border border-[#C9A45C]/20 shadow-xl flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-[#C9A45C] shrink-0" />
              <h2 className="font-serif text-xl font-bold text-[#F5F2EB]">{faq.question}</h2>
            </div>
            <p className="text-sm text-[#999999] leading-relaxed pl-8">
              {faq.answer}
            </p>
            <div className="pl-8 pt-2">
              <span className="text-[10px] uppercase tracking-widest bg-zinc-900 border border-zinc-800 text-[#C9A45C] px-2.5 py-1 rounded">
                Category: {faq.category}
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
