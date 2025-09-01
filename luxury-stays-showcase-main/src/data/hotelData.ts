import { Room, Service, GalleryItem } from '@/types/hotel';

// Import images
import heroHotel from '@/assets/hero-hotel.jpg';
import roomStandard from '@/assets/room-standard.jpg';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import spaService from '@/assets/spa-service.jpg';
import restaurantService from '@/assets/restaurant-service.jpg';
import poolService from '@/assets/pool-service.jpg';
import gymService from '@/assets/gym-service.jpg';
import toursService from '@/assets/tours-service.jpg';

export const rooms: Room[] = [
  {
    id: 'standard',
    name: 'Standard Room',
    type: 'standard',
    description: 'Elegante habitación con todas las comodidades esenciales para una estancia perfecta. Cama king size, baño de mármol y vista a la ciudad.',
    price: 200,
    image: roomStandard,
    amenities: ['Wi-Fi Gratis', 'TV 55"', 'Minibar', 'Caja Fuerte', 'Aire Acondicionado'],
    available: 8,
    maxGuests: 2
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    type: 'deluxe',
    description: 'Habitación espaciosa con área de estar separada, muebles premium y acabados de lujo. Vista panorámica y amenidades exclusivas.',
    price: 350,
    image: roomDeluxe,
    amenities: ['Wi-Fi Gratis', 'TV 65"', 'Minibar Premium', 'Caja Fuerte', 'Aire Acondicionado', 'Balcón Privado'],
    available: 5,
    maxGuests: 3
  },
  {
    id: 'suite',
    name: 'Presidential Suite',
    type: 'suite',
    description: 'La suite más exclusiva del hotel con múltiples habitaciones, comedor privado y las mejores vistas. Servicio de conserjería personalizado.',
    price: 750,
    image: roomSuite,
    amenities: ['Wi-Fi Gratis', 'TV 75"', 'Minibar Premium', 'Caja Fuerte', 'Aire Acondicionado', 'Balcón Privado', 'Jacuzzi', 'Servicio de Mayordomo'],
    available: 2,
    maxGuests: 4
  }
];

export const services: Service[] = [
  {
    id: 'spa',
    name: 'Spa & Wellness',
    description: 'Centro de bienestar con tratamientos exclusivos, masajes relajantes y terapias holísticas para renovar cuerpo y mente.',
    image: spaService,
    icon: 'Sparkles'
  },
  {
    id: 'restaurant',
    name: 'Restaurante Gourmet',
    description: 'Experiencia culinaria excepcional con chef internacional, ingredientes premium y maridajes perfectos.',
    image: restaurantService,
    icon: 'UtensilsCrossed'
  },
  {
    id: 'pool',
    name: 'Piscina Infinity',
    description: 'Piscina infinita con vistas espectaculares, área de relajación y servicio de bebidas premium.',
    image: poolService,
    icon: 'Waves'
  },
  {
    id: 'gym',
    name: 'Gimnasio Premium',
    description: 'Gimnasio de última generación con equipamiento profesional, entrenadores personales y clases grupales.',
    image: gymService,
    icon: 'Dumbbell'
  },
  {
    id: 'tours',
    name: 'Tours Exclusivos',
    description: 'Experiencias personalizadas y tours privados para descubrir los mejores destinos con guías expertos.',
    image: toursService,
    icon: 'MapPin'
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'image',
    src: heroHotel,
    caption: 'Fachada principal del Hotel Luxury',
    category: 'exterior'
  },
  {
    id: '2',
    type: 'image',
    src: roomStandard,
    caption: 'Habitación Standard',
    category: 'rooms'
  },
  {
    id: '3',
    type: 'image',
    src: roomDeluxe,
    caption: 'Habitación Deluxe',
    category: 'rooms'
  },
  {
    id: '4',
    type: 'image',
    src: roomSuite,
    caption: 'Suite Presidencial',
    category: 'rooms'
  },
  {
    id: '5',
    type: 'image',
    src: spaService,
    caption: 'Centro de Spa y Wellness',
    category: 'facilities'
  },
  {
    id: '6',
    type: 'image',
    src: restaurantService,
    caption: 'Restaurante Gourmet',
    category: 'dining'
  },
  {
    id: '7',
    type: 'image',
    src: poolService,
    caption: 'Piscina Infinity',
    category: 'facilities'
  },
  {
    id: '8',
    type: 'image',
    src: gymService,
    caption: 'Gimnasio Premium',
    category: 'facilities'
  }
];