import type { NavigationItem, SocialLink } from '../types/navigation.js';

export const mainNavigation: NavigationItem[] = [
  { label: 'Carta', href: '#carta' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Opiniones', href: '#opiniones' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export const headerAction: NavigationItem = {
  label: 'Reservar Mesa',
  href: '#reservas',
};

export const socialLinks: SocialLink[] = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/WiruRestauranteParilla',
    icon: 'facebook',
    ariaLabel: 'Visitar página oficial de Wiru Restaurante Parrilla en Facebook',
  },
];
