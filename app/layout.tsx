import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Gentlemen's Club | Luxury Barbershop & Grooming",
  description: "Your Style. Your Signature. Our Craft. Premium luxury barbershop offering precision cuts, hot towel shaves, and bespoke grooming rituals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#080808] text-[#F5F2EB] font-sans selection:bg-[#C9A45C] selection:text-black">
        {children}
      </body>
    </html>
  );
}
