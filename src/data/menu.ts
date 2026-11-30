import type { MenuItem } from '../types/index.js';
import bifeImg from '../assets/images/dish-bife-chorizo.jpg';
import parrillaImg from '../assets/images/dish-parrilla-mixta.jpg';
import anticuchosImg from '../assets/images/dish-anticuchos.jpg';
import alitasImg from '../assets/images/dish-alitas.jpg';
import costillasImg from '../assets/images/dish-costillas.jpg';
import coctelImg from '../assets/images/dish-coctel.jpg';

export const menuItems: MenuItem[] = [
  {
    id: 'bife-chorizo',
    name: 'Bife de Chorizo a la Brasa',
    category: 'Cortes Selectos',
    description: 'Corte grueso y jugoso sellado al carbón, con papas doradas crocantes y chimichurri parrillero.',
    price: 'S/ 45',
    specs: '350g de carne madurada',
    spec: '350g de carne madurada',
    pricePrefix: 'Desde',
    featured: true,
    image: bifeImg,
    alt: 'Bife de chorizo jugoso servido recién salido de la parrilla',
  },
  {
    id: 'parrilla-mixta',
    name: 'Gran Parrilla Wiru',
    category: 'Para Compartir',
    description: 'Selección abundante de cortes de res, chuleta parrillera, brochetas de anticucho y chorizo artesanal.',
    price: 'S/ 70',
    specs: 'Ideal para 2 a 3 personas',
    spec: 'Ideal para 2 a 3 personas',
    pricePrefix: 'Porción familiar',
    featured: true,
    image: parrillaImg,
    alt: 'Parrillada mixta completa con varios tipos de carne y guarniciones',
  },
  {
    id: 'anticuchos-tradicionales',
    name: 'Brochetas de Anticuchos',
    category: 'Tradición Peruana',
    description: 'Corazón de res marinado en ají panca y especias a fuego vivo, acompañado de papas doradas y choclo.',
    price: 'S/ 20',
    specs: 'Porción clásica de 2 palitos',
    spec: 'Porción clásica de 2 palitos',
    pricePrefix: 'Porción',
    featured: true,
    image: anticuchosImg,
    alt: 'Brochetas de anticuchos peruanos a las brasas humeantes',
  },
  {
    id: 'alitas-parrilleras',
    name: 'Alitas a la Brasa Glaseadas',
    category: 'Piqueos & Brasas',
    description: 'Alitas doradas al carbón con salsa barbacoa artesanal de la casa y toque aromático de ajonjolí.',
    price: 'S/ 25',
    specs: 'Porción de 8 piezas crocantes',
    spec: 'Porción de 8 piezas crocantes',
    pricePrefix: 'Porción',
    featured: false,
    image: alitasImg,
    alt: 'Alitas de pollo glaseadas con salsa barbacoa a la parrilla',
  },
  {
    id: 'costillas-bbq',
    name: 'Costillas Ahumadas a la Leña',
    category: 'Cortes Selectos',
    description: 'Costillar de cerdo en cocción lenta con reducción agridulce parrillera y guarnición de papas doradas.',
    price: 'S/ 35',
    specs: '400g aprox. en salsa artesanal',
    spec: '400g aprox. en salsa artesanal',
    pricePrefix: 'Desde',
    featured: false,
    image: costillasImg,
    alt: 'Costillas de cerdo tiernas bañadas en salsa ahumada',
  },
  {
    id: 'coctel-wiru',
    name: 'Chilcano & Cócteles Wiru',
    category: 'Bebidas & Brindis',
    description: 'Coctelería artesanal con pisco, toques cítricos y macerados de la casa para maridar tus carnes.',
    price: 'S/ 15',
    specs: 'Preparado al momento',
    spec: 'Preparado al momento',
    pricePrefix: 'Vaso',
    featured: false,
    image: coctelImg,
    alt: 'Vaso de cóctel artesanal refrescante con rodaja cítrica',
  },
];

export const catalogItems = menuItems;
