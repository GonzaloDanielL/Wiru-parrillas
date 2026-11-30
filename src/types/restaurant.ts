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
}
