import type { SiteMetadata } from '../types/index.js';
import { restaurantInfo } from './restaurant.js';

export const siteMetadata: SiteMetadata = {
  name: restaurantInfo.name,
  tagline: restaurantInfo.slogan,
  description: restaurantInfo.description,
  address: `${restaurantInfo.address}, ${restaurantInfo.city}, ${restaurantInfo.region}`,
  phone: restaurantInfo.phone,
  phoneClean: restaurantInfo.phoneClean,
  schedule: `${restaurantInfo.schedule.days}: ${restaurantInfo.schedule.hours}`,
  email: restaurantInfo.email,
  googleMapsEmbedUrl: restaurantInfo.googleMapsEmbedUrl,
  url: 'https://wiru-parrillas.pe',
};
