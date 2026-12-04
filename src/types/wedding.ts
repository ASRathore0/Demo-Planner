export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappPrefill: string;
  idealFor: string[];
}

export type PortfolioCategory =
  | 'All'
  | 'Bride & Groom Entry'
  | 'Palki Entry'
  | 'Fireworks & SFX'
  | 'Home Decoration'
  | 'DJ & Entertainment'
  | 'Stage & Venue';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  caption: string;
  mediaType: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface InstagramPost {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  postUrl: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  coupleName: string;
  eventType: string;
  location: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  weddingDate: string;
  eventLocation: string;
  eventType: string;
  servicesRequired: string[];
  estimatedBudget: string;
  message: string;
}
