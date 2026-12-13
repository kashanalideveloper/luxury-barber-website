import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-[#F5F2EB]">
      <span className="text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-bold block mb-3 text-center">
        Legal Information
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-12">
        Privacy Policy
      </h1>
      
      <div className="bg-[#111111] p-8 sm:p-12 rounded-lg border border-[#C9A45C]/20 space-y-8 text-sm text-[#999999] leading-relaxed">
        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">1. Information We Collect</h3>
          <p>When you book an appointment or contact us via our website or WhatsApp concierge, we collect basic contact information such as your name, phone number, and selected grooming preferences to facilitate your reservation.</p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">2. How We Use Your Information</h3>
          <p>Your information is solely used to manage appointments, provide customer service, and communicate appointment reminders or updates regarding your grooming sessions at The Gentlemen&apos;s Club.</p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">3. Data Security</h3>
          <p>We implement rigorous security measures to protect your personal information from unauthorized access, alteration, or disclosure.</p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-[#F5F2EB] mb-2">4. Contact Us</h3>
          <p>If you have any questions regarding our privacy practices, please contact us directly via our Contact page or WhatsApp concierge.</p>
        </div>
      </div>
    </div>
  );
}
