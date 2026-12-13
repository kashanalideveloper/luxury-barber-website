import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "The Gentlemen's Club | Luxury Barbershop & Grooming",
  description: "Your Style. Your Signature. Our Craft. Premium luxury barbershop offering precision cuts, hot towel shaves, and bespoke grooming rituals.",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${manrope.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[#080808] text-[#F5F2EB] font-sans selection:bg-[#C9A45C] selection:text-black">
        <Navbar />
        <main className="flex-grow pt-20 sm:pt-24">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
