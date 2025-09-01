export interface Room {
  id: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite';
  description: string;
  price: number;
  image: string;
  amenities: string[];
  available: number;
  maxGuests: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  caption: string;
  category: 'rooms' | 'facilities' | 'dining' | 'exterior';
}

export interface Reservation {
  id: string;
  roomId: string;
  guestName: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
}