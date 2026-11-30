import type { ImageMetadata } from 'astro';

export interface SiteMetadata {
  name: string;
  tagline: string;
  description: string;
  address?: string;
  phone?: string;
  phoneClean?: string;
  schedule?: string;
  email?: string;
  googleMapsEmbedUrl?: string;
  url?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  ariaLabel: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  specs: string;
  spec?: string;
  pricePrefix?: string;
  featured: boolean;
  image: ImageMetadata;
  alt: string;
}

export interface BusinessSchedule {
  days: string;
  hours: string;
}

export interface BusinessInfo {
  name: string;
  commercialName: string;
  slogan: string;
  description: string;
  address: string;
  city: string;
  region: string;
  country: string;
  phone: string;
  phoneClean: string;
  whatsapp: string;
  whatsappUrl: string;
  email: string;
  schedule: BusinessSchedule;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: string;
  tag?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}
