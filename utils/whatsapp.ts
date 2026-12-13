import { WHATSAPP_NUMBER, SALON_NAME } from '@/data/barberData';

export interface BookingDetails {
  serviceName: string;
  barberName: string;
  date: string;
  time: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
}

export interface ContactDetails {
  name: string;
  phone: string;
  email?: string;
  message: string;
}

export function openWhatsAppBooking(details: BookingDetails): void {
  const message = `Hello *${SALON_NAME}*,

I would like to request a booking appointment:
• *Service:* ${details.serviceName}
• *Barber:* ${details.barberName}
• *Date:* ${details.date}
• *Time:* ${details.time}
• *Name:* ${details.customerName}
• *Phone:* ${details.customerPhone}
${details.notes ? `• *Notes:* ${details.notes}` : ''}

Please confirm availability. Thank you!`;

  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  window.open(url, '_blank');
}

export function openWhatsAppContact(details: ContactDetails): void {
  const message = `Hello *${SALON_NAME}*,

Inquiry from Website:
• *Name:* ${details.name}
• *Phone:* ${details.phone}
${details.email ? `• *Email:* ${details.email}` : ''}
• *Message:* ${details.message}`;

  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  window.open(url, '_blank');
}

export function openWhatsAppDirect(customText?: string): void {
  const defaultText = `Hello *${SALON_NAME}*, I would like to inquire about your grooming services and appointments.`;
  const text = customText || defaultText;
  const encodedMessage = encodeURIComponent(text);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  window.open(url, '_blank');
}
