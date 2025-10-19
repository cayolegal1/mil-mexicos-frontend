// Checkin related types
export interface Checkin {
  id: number;
  userId: number;
  challengeId: number;
  locationId: number | null;
  notes: string | null;
  image: string | null;
  latitude: number | null;
  longitude: number | null;
  transportMode: string | null;
  distance: number | null;
  isVerified: boolean;
  verifiedAt: Date | null;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  challenge?: Challenge;
  location?: Location;
}

export interface CreateCheckinDto {
  challengeId: number;
  locationId?: number;
  notes?: string;
  image?: string;
  latitude?: number;
  longitude?: number;
  transportMode?: string;
  distance?: number;
  isPublic?: boolean;
}

export interface UpdateCheckinDto {
  notes?: string;
  image?: string;
  latitude?: number;
  longitude?: number;
  transportMode?: string;
  distance?: number;
  isPublic?: boolean;
}

export interface VerifyCheckinDto {
  isVerified: boolean;
}

// Import related types
import type { User } from "./user";
import type { Challenge } from "./challenge";
import type { Location } from "./location";
