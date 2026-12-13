'app/contact/page.tsx';

'use client';

import React, { useState } from 'react';
import { Phone, MapPin, Clock, Mail, Send, CheckCircle } from 'lucide-react';
import { openWhatsAppContact } from '@/utils/whatsapp';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please fill in your name, phone number, and message.');
      return;
    }
    setError('');
    openWhatsAppContact({ name, phone, email, message });
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen py-12">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
        <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3">
          Get in Touch
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2EB] mb-6">
          Sanctuary Contact & Location
        </h1>
        <p className="max-w-2xl mx-auto text-[#999999] text-base leading-relaxed">
          We invite you to visit our sanctuary or connect with our concierge instantly via WhatsApp for any inquiries.
        </p>
      </section>

      {/* Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details & Info */}
          <div className="flex flex-col gap-8">
            <div className="bg-[#111111] p-8 rounded-lg border border-[#C9A45C]/20 shadow-xl flex flex-col gap-6">
              <h2 className="font-serif text-2xl font-bold text-[#C9A45C]">Contact Information</h2>
              <ul className="flex flex-col gap-6 text-sm text-[#999999]">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#F5F2EB] block mb-1">Sanctuary Address</strong>
                    <span>742 Evergreen Terrace, Suite 100, Luxury District, Beverly Hills, CA</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#F5F2EB] block mb-1">Direct Phone / WhatsApp</strong>
                    <span>+1 (555) 123-4567</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#F5F2EB] block mb-1">Email Inquiry</strong>
                    <span>concierge@gentlemensclub.com</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-[#111111] p-8 rounded-lg border border-[#C9A45C]/20 shadow-xl flex flex-col gap-6">
              <h2 className="font-serif text-2xl font-bold text-[#C9A45C]">Hours of Craft</h2>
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
          </div>

          {/* Contact Form with WhatsApp */}
          <div className="bg-[#111111] p-8 sm:p-12 rounded-lg border border-[#C9A45C]/30 shadow-2xl flex flex-col justify-center">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <h2 className="font-serif text-2xl font-bold text-[#F5F2EB]">Send a Message</h2>
                <p className="text-xs text-[#999999]">
                  Submit your inquiry and connect instantly with our WhatsApp concierge.
                </p>

                {error && (
                  <p className="text-xs text-red-400 bg-red-950/30 border border-red-900/50 p-3 rounded">{error}</p>
                )}

                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#999999] mb-2">Your Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Charles Sterling"
                      className="w-full bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#999999] mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +1 (555) 345-6789"
                      className="w-full bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#999999] mb-2">Email (Optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. charles@example.com"
                      className="w-full bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#999999] mb-2">Message *</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How may we assist you with your grooming inquiry?"
                      rows={4}
                      className="w-full bg-[#0c0c0c] border border-zinc-800 rounded px-4 py-3 text-[#F5F2EB] text-sm focus:border-[#C9A45C] focus:outline-none resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#25D366] text-white font-bold text-xs uppercase tracking-widest rounded hover:bg-[#20ba5a] transition-all flex items-center justify-center gap-2 shadow-xl"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Send via WhatsApp</span>
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center text-center gap-6 py-12">
                <div className="w-16 h-16 rounded-full bg-[#25D366]/20 border border-[#25D366]/50 flex items-center justify-center text-[#25D366]">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-[#F5F2EB]">WhatsApp Opened</h2>
                <p className="text-sm text-[#999999] leading-relaxed">
                  Your message has been pre-filled in WhatsApp. Please press <strong className="text-white">Send</strong> to reach our concierge.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-3 bg-[#C9A45C] text-black text-xs font-bold uppercase tracking-widest rounded hover:bg-[#E5C78A]"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
