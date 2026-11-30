import type { ImageMetadata } from 'astro';

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  specs?: string;
  featured?: boolean;
  image: ImageMetadata;
  alt: string;
}
