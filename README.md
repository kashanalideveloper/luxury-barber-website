This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
This project Prompt

# THE GENTLEMEN'S CLUB — FRONTEND DEVELOPMENT PROMPT

Act as a senior frontend developer and premium UI/UX designer with 10+ years of experience.

Build a complete, highly polished luxury barber shop website using:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- React Hook Form
- Zod

## IMPORTANT PROJECT RESTRICTIONS

This is a FRONTEND-ONLY project.

DO NOT create:

- Admin dashboard
- Backend
- API routes
- Database
- Authentication
- Supabase integration
- Server-side booking system

Use local static data and reusable TypeScript data objects.

## BRAND

Name: THE GENTLEMEN'S CLUB

Tagline: Your Style. Your Signature. Our Craft.

Colors:

- Background: #080808
- Secondary: #111111
- Cards: #171717
- Gold: #C9A45C
- Light gold: #E5C78A
- White: #F5F2EB
- Muted: #999999

Fonts:

- Cormorant Garamond for headings
- Manrope for body

## PUBLIC PAGES

1. Home
2. About Us
3. Services
4. Our Barbers
5. Gallery
6. Pricing
7. Online Booking
8. Contact Us
9. FAQ

## HOMEPAGE

Create:

- Premium sticky navigation
- Full-screen cinematic hero
- Large editorial heading
- Brand introduction
- Featured services
- About studio
- Why choose us
- Barber profiles
- Gallery preview
- Testimonials
- Appointment CTA
- Location and hours
- Premium footer

## BOOKING EXPERIENCE

Build an interactive multi-step frontend booking flow:

1. Select service.
2. Select barber.
3. Select appointment date.
4. Select a demo available time.
5. Enter customer details.
6. Review booking.
7. Show booking confirmation.

Use local demo availability data.

Use React state for the booking flow and optional localStorage for temporary persistence.

Clearly treat all availability as demo information. Do not claim an actual appointment has been reserved or confirmed by the business.

## DESIGN REQUIREMENTS

- Luxury black and gold aesthetic.
- Premium editorial layouts.
- Large, professional photography.
- Elegant gold accents.
- Minimalist cards.
- Sophisticated typography.
- Smooth hover effects.
- Framer Motion transitions.
- Responsive mobile navigation.
- Proper spacing and alignment.
- Premium loading and empty states.

## FUNCTIONAL REQUIREMENTS

Every navigation link must work.

All service filters must work.

Gallery filters must work.

Testimonials slider must work.

Booking steps must work.

Form validation must work.

Buttons must have meaningful actions.

Do not create dead UI elements.

Use static sample content and TypeScript data files.

## PERFORMANCE AND SEO

- Use Next.js Image.
- Optimize image sizes.
- Use server components by default.
- Avoid unnecessary client components.
- Implement page metadata.
- Create sitemap and robots.txt.
- Ensure responsive design.
- Avoid layout shifts.
- Respect reduced motion settings.

## FINAL DELIVERY

Deliver a complete frontend-only website with:

- All nine public pages.
- Reusable components.
- Responsive layouts.
- Working interactions.
- Demo booking flow.
- SEO setup.
- Clean TypeScript code.
- README with setup instructions.

Do not create any backend, database, API, authentication or admin dashboard.

The final website must look like a premium international barber brand, not a generic salon template.
Implement WhatsApp integration throughout THE GENTLEMEN'S CLUB website using Next.js, TypeScript and Tailwind CSS.

Requirements:

1. Connect the Contact Form to WhatsApp using the WhatsApp Click-to-Chat API (https://wa.me/).
2. Connect the Online Booking Form to WhatsApp.
3. Generate a dynamic, pre-filled WhatsApp message containing customer name, phone, selected service, barber, appointment date, time and additional notes.
4. Add a floating WhatsApp button at the bottom-right corner on all public pages.
5. Add WhatsApp booking buttons to service cards.
6. Use one reusable WhatsApp utility function.
7. Keep the actual WhatsApp business number in a centralized configuration file.
8. Properly URL-encode all messages.
9. Validate form fields before opening WhatsApp.
10. Make everything responsive and consistent with the luxury black-and-gold design.

IMPORTANT:

- Frontend only.
- No backend, API, database or email integration.
- Open WhatsApp with a pre-filled message.
- Customer must manually press Send.
- Do not claim bookings are confirmed automatically.
- Do not modify unrelated existing components or functionality.
