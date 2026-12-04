import {
  BRAND_INFO,
  INSTAGRAM_POSTS,
  PORTFOLIO_ITEMS,
  PROCESS_STEPS,
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/weddingData';
import type { EnquiryPayload } from '../types/wedding';

/**
 * Repository layer designed for seamless transition from static editorial data
 * to a Laravel + MySQL REST backend (e.g., VITE_API_BASE_URL=/api).
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

export async function fetchSiteData() {
  if (API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}/v1/homepage`);
      if (response.ok) {
        return await response.json();
      }
    } catch {
      // Fallback to curated local data if backend is offline or unconfigured
    }
  }

  return {
    brand: BRAND_INFO,
    services: SERVICES,
    portfolio: PORTFOLIO_ITEMS,
    processSteps: PROCESS_STEPS,
    whyChooseUs: WHY_CHOOSE_US,
    instagramPosts: INSTAGRAM_POSTS,
    testimonials: TESTIMONIALS,
  };
}

export function buildWhatsAppUrl(text: string): string {
  const digits = BRAND_INFO.whatsappRaw.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function formatEnquiryWhatsAppMessage(payload: EnquiryPayload): string {
  const servicesList =
    payload.servicesRequired.length > 0
      ? payload.servicesRequired.join(', ')
      : 'Full Wedding Planning Consultation';

  return [
    'Namaste Lucknow Wedding Planner,',
    '',
    'I would like to enquire about planning an upcoming celebration:',
    `• Name: ${payload.fullName.trim()}`,
    `• Phone: ${payload.phone.trim()}`,
    `• Event Date: ${payload.weddingDate || 'Flexible / To be decided'}`,
    `• Venue / Location: ${payload.eventLocation.trim()}`,
    `• Event Type: ${payload.eventType}`,
    `• Services Interested In: ${servicesList}`,
    `• Estimated Budget: ${payload.estimatedBudget || 'Prefer to discuss'}`,
    payload.message.trim() ? `• Vision & Notes: ${payload.message.trim()}` : '',
    '',
    'Please share availability and concept options.',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<{
  whatsappUrl: string;
  persistedToBackend: boolean;
}> {
  let persistedToBackend = false;

  if (API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}/v1/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      persistedToBackend = response.ok;
    } catch {
      persistedToBackend = false;
    }
  }

  const message = formatEnquiryWhatsAppMessage(payload);
  return {
    whatsappUrl: buildWhatsAppUrl(message),
    persistedToBackend,
  };
}
