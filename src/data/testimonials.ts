import type { Testimonial } from '../types/index.js';

export const testimonialsList: Testimonial[] = [
  {
    id: 'carlos-m',
    quote: 'La mejor parada parrillera en Casma. Los cortes a la leña y los anticuchos tienen ese punto ahumado exacto que solo se logra con buena brasa viva.',
    author: 'Carlos Mendoza',
    role: 'Comensal local de Casma',
    rating: 5,
  },
  {
    id: 'valeria-r',
    quote: 'La parrillada mixta es generosa y sabrosa. Las alitas con salsa de la casa y el ambiente familiar hacen que sea el lugar favorito para cenar.',
    author: 'Valeria Rosales',
    role: 'Visitante de Áncash',
    rating: 5,
  },
  {
    id: 'jorge-l',
    quote: 'Excelente atención nocturna en Jr. Miguel Grau. Las carnes llegan jugosas, las papas doradas en su punto y la coctelería artesanal complementa todo.',
    author: 'Jorge Loyola',
    role: 'Cliente frecuente',
    rating: 5,
  },
];

export const testimonials = testimonialsList;
