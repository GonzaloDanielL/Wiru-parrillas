import type { BusinessInfo, BenefitItem } from '../types/index.js';

export const restaurantInfo: BusinessInfo = {
  name: 'Wiru Restaurante Parrilla',
  commercialName: 'Wiru parrillas',
  slogan: 'Auténticas brasas, carnes a la leña y anticuchos en Casma',
  description: 'Especialistas en cortes a la leña, anticuchos tradicionales, alitas a la brasa y cócteles artesanales en el corazón de Casma, Áncash.',
  address: 'Jr. Miguel Grau 954',
  city: 'Casma',
  region: 'Áncash',
  country: 'Perú',
  phone: '+51 932 364 826',
  phoneClean: '51 932 364 826',
  whatsapp: '+51 932 364 826',
  whatsappUrl: 'https://wa.me/51932364826?text=Hola%20Wiru%20Parrillas%2C%20quisiera%20solicitar%20informaci%C3%B3n%20y%20reservar%20una%20mesa.',
  email: 'wiru@gmail.com',
  schedule: {
    days: 'Lunes a Domingo',
    hours: '6:30 PM - 11:30 PM',
  },
  googleMapsUrl: 'https://maps.google.com/?q=Jr.+Miguel+Grau+954,+Casma,+Ancash,+Peru',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Jr.+Miguel+Grau+954,+Casma,+Ancash,+Peru&output=embed',
};

// Alias para compatibilidad de layouts y secciones
export const businessInfo = restaurantInfo;

export const benefitsList: BenefitItem[] = [
  {
    title: 'Brasa y Leña Seleccionada',
    description: 'Cocción paciente con maderas y carbón vegetal que aportan el inconfundible aroma ahumado a cada corte.',
    icon: 'flame',
    tag: 'Técnica Tradicional',
  },
  {
    title: 'Cortes Tiernos y Marinados',
    description: 'Carnes de calidad preparadas con aderezos caseros y el punto de cocción exacto solicitado por el comensal.',
    icon: 'utensils',
    tag: 'Sabor Auténtico',
  },
  {
    title: 'Ambiente Familiar en Casma',
    description: 'Espacio cálido y cómodo en pleno centro de la ciudad para compartir cenas, celebraciones y momentos especiales.',
    icon: 'heart',
    tag: 'Encuentro Nocturno',
  },
];

export const aboutBenefits = benefitsList;
export const restaurantBenefits = benefitsList;
