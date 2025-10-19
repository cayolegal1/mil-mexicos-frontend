// Location related types
export interface Location {
  id: number;
  name: string;
  description: string | null;
  latitude: number;
  longitude: number;
  image: string | null;
  videoUrl?: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  category: string | null;
  subcategory: string | null;
  rating: number | null;
  reviewCount: number | null;
  isActive: boolean;
  isPro: boolean;
  isMagicalTown: boolean;
  // New normalized fields
  fee?: number | null;
  openingHours?: string | null;
  depth?: number | null;
  visitorTips?: string | null;
  comboTickets?: string | null;
  // New normalized relations
  destinationImages?: LocationImage[];
  challenges?: any[]; // Challenge[] - avoiding circular import
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateLocationDto {
  name: string;
  description?: string;
  latitude: number;
  longitude: number;
  image?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  category?: string;
  subcategory?: string;
  rating?: number;
  reviewCount?: number;
  isActive?: boolean;
  isPro?: boolean;
  isMagicalTown?: boolean;
}

export interface UpdateLocationDto {
  name?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  image?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  category?: string;
  subcategory?: string;
  rating?: number;
  reviewCount?: number;
  isActive?: boolean;
  isPro?: boolean;
  isMagicalTown?: boolean;
}

// New normalized relation types
export interface LocationImage {
  id: number;
  locationId: number;
  imageUrl: string;
  caption: string | null;
  order: number;
  isActive: boolean;
}
