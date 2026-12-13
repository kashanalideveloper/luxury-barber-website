export interface Service {
  id: string;
  name: string;
  category: 'haircuts' | 'shaves' | 'grooming' | 'packages';
  price: number;
  duration: string;
  description: string;
  image: string;
  popular?: boolean;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  image: string;
  specialties: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'haircut' | 'beard' | 'shave' | 'styling';
  image: string;
  barber: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  service: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const WHATSAPP_NUMBER = "15551234567";
export const SALON_NAME = "THE GENTLEMEN'S CLUB";

export const SERVICES: Service[] = [
  {
    id: 'signature-cut',
    name: 'The Signature Gentleman Cut',
    category: 'haircuts',
    price: 65,
    duration: '45 min',
    description: 'Precision haircut tailored to your face shape, including consultation, wash, scalp massage, hot towel finish, and professional styling.',
    image: '/images/gallery3.jpg',
    popular: true,
  },
  {
    id: 'royal-shave',
    name: 'Royal Hot Towel Straight Razor Shave',
    category: 'shaves',
    price: 55,
    duration: '35 min',
    description: 'Traditional straight razor shave featuring multiple steaming hot towels, pre-shave botanical oils, warm lather, and soothing aftershave balm.',
    image: '/images/hero.jpg',
    popular: true,
  },
  {
    id: 'beard-sculpting',
    name: 'Master Beard Sculpting & Trim',
    category: 'grooming',
    price: 45,
    duration: '30 min',
    description: 'Expert beard shaping, line cleanup with straight razor, trimming to desired length, and conditioning with organic beard oil and balm.',
    image: '/images/barber1.jpg',
  },
  {
    id: 'executive-package',
    name: 'The Executive Ritual (Cut & Shave)',
    category: 'packages',
    price: 110,
    duration: '75 min',
    description: 'Our ultimate combination package. The Signature Gentleman Cut paired with the Royal Hot Towel Straight Razor Shave and complimentary beverage.',
    image: '/images/about.jpg',
    popular: true,
  },
  {
    id: 'scalp-treatment',
    name: 'Revitalizing Scalp Treatment',
    category: 'grooming',
    price: 40,
    duration: '25 min',
    description: 'Deep cleansing exfoliating scalp scrub, therapeutic massage to stimulate hair follicles, and nutrient-rich hydration mask.',
    image: '/images/gallery1.jpg',
  },
  {
    id: 'father-son',
    name: 'Father & Son Heirloom Cut',
    category: 'packages',
    price: 95,
    duration: '60 min',
    description: 'Side-by-side signature haircuts for father and son (under 12). Includes styling and refreshments for both.',
    image: '/images/barber2.jpg',
  },
  {
    id: 'grey-blending',
    name: 'Discrete Grey Blending',
    category: 'grooming',
    price: 50,
    duration: '30 min',
    description: 'Natural-looking color camouflage that subtly reduces grey hair for a youthful, distinguished appearance in just 10 minutes.',
    image: '/images/barber3.jpg',
  },
  {
    id: 'facial-grooming',
    name: 'Botanical Express Facial',
    category: 'grooming',
    price: 45,
    duration: '30 min',
    description: 'Deep cleansing, steam, gentle exfoliation, and targeted hydration designed specifically for men’s skin.',
    image: '/images/gallery3.jpg',
  },
];

export const BARBERS: Barber[] = [
  {
    id: 'alexander-cross',
    name: 'Alexander Cross',
    role: 'Master Barber & Founder',
    experience: '18 Years Experience',
    bio: 'Trained in Savile Row and Milan, Alexander brings old-world craftsmanship and uncompromising attention to detail to every client.',
    image: '/images/barber1.jpg',
    specialties: ['Classic Tapers', 'Straight Razor Shaves', 'Scissor Work'],
  },
  {
    id: 'julian-vance',
    name: 'Julian Vance',
    role: 'Head of Styling',
    experience: '12 Years Experience',
    bio: 'Renowned for modern textured crops, precision fades, and bespoke beard architecture. Julian stays ahead of global grooming trends.',
    image: '/images/barber2.jpg',
    specialties: ['Skin Fades', 'Modern Pompadours', 'Beard Design'],
  },
  {
    id: 'marcus-sterling',
    name: 'Marcus Sterling',
    role: 'Senior Grooming Specialist',
    experience: '10 Years Experience',
    bio: 'An expert in traditional hot towel shaves and classic gentleman grooming. Marcus delivers an exceptionally relaxing and refined chair experience.',
    image: '/images/barber3.jpg',
    specialties: ['Hot Towel Shaves', 'Executive Cuts', 'Scalp Treatments'],
  },
  {
    id: 'gabriel-santos',
    name: 'Gabriel Santos',
    role: 'Stylist & Colorist',
    experience: '8 Years Experience',
    bio: 'Specializing in grey blending, corrective styling, and personalized hair care consultations for the discerning professional.',
    image: '/images/barber1.jpg',
    specialties: ['Grey Blending', 'Texture Styling', 'Hair Health'],
  },
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Executive Low Fade & Beard Trim',
    category: 'haircut',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop',
    barber: 'Julian Vance',
  },
  {
    id: 'g2',
    title: 'Traditional Straight Razor Shave',
    category: 'shave',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop',
    barber: 'Marcus Sterling',
  },
  {
    id: 'g3',
    title: 'Classic Pompadour with Taper',
    category: 'styling',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop',
    barber: 'Alexander Cross',
  },
  {
    id: 'g4',
    title: 'Sculpted Beard & Mustache Styling',
    category: 'beard',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop',
    barber: 'Julian Vance',
  },
  {
    id: 'g5',
    title: 'Modern Crop & Skin Fade',
    category: 'haircut',
    image: 'https://images.unsplash.com/photo-1512864082155-eb65551390f7?q=80&w=800&auto=format&fit=crop',
    barber: 'Gabriel Santos',
  },
  {
    id: 'g6',
    title: 'Refined Business Cut',
    category: 'haircut',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop',
    barber: 'Alexander Cross',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Jonathan Wright',
    comment: 'The Gentlemen’s Club is unmatched. From the moment you step in, offered a fine whiskey, to the meticulous precision of Alexander’s haircut. Absolute perfection.',
    rating: 5,
    service: 'The Signature Gentleman Cut',
    date: '2 weeks ago',
  },
  {
    id: 't2',
    name: 'Elijah Montgomery',
    comment: 'Julian gave me the best fade and beard trim I’ve ever had. The hot towel treatment feels like pure luxury. My go-to sanctuary from now on.',
    rating: 5,
    service: 'Executive Ritual',
    date: '1 month ago',
  },
  {
    id: 't3',
    name: 'David Harrington',
    comment: 'An exquisite atmosphere of elegance and class. Marcus is a master of his craft. If you appreciate traditional grooming done to absolute perfection, look no further.',
    rating: 5,
    service: 'Royal Hot Towel Shave',
    date: '3 weeks ago',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I book an appointment?',
    answer: 'You can easily book online through our interactive booking system or instantly connect with our concierge via WhatsApp to secure your preferred time and barber.',
    category: 'Booking',
  },
  {
    question: 'What should I expect during my first visit?',
    answer: 'Upon arrival, you will be greeted with a complimentary beverage of your choice (whiskey, craft beer, or espresso), consultation with your master barber, and a relaxing grooming ritual.',
    category: 'General',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We kindly request at least 4 hours notice for any rescheduling or cancellations so we can accommodate other gentlemen on our waiting list.',
    category: 'Policies',
  },
  {
    question: 'Do you accept walk-ins?',
    answer: 'While we primarily operate on an appointment basis to ensure dedicated time for every client, we do accept walk-ins based on daily availability.',
    category: 'Booking',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, Apple Pay, Google Pay, and contactless mobile payments.',
    category: 'General',
  },
];
