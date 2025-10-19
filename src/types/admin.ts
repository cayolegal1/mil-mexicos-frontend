// Admin related types
import { User, Challenge, Checkin, Location } from './index';

export interface AdminPhoto {
  id: number;
  userId: number;
  challengeId: number;
  locationId?: number;
  image?: string;
  notes?: string;
  latitude?: number;
  longitude?: number;
  transportMode?: string;
  isVerified: boolean;
  verifiedAt?: Date;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: number;
    name: string;
    email: string;
    avatar?: string;
  };
  challenge: {
    id: number;
    title: string;
    category: string;
  };
  location?: {
    id: number;
    name: string;
    city?: string;
    state?: string;
  };
}

export interface AdminAnalytics {
  summary?: {
    totalCheckins: number;
    totalUsers: number;
    totalChallenges: number;
  };
  trends?: {
    checkinsByDay: Array<{
      createdAt: Date;
      _count: { id: number };
    }>;
  };
  topLocations?: Array<{
    locationId: number;
    _count: { id: number };
  }>;
  topChallenges?: Array<{
    challengeId: number;
    _count: { id: number };
  }>;
  engagement?: {
    activeUsers: number;
    averageCheckinsPerUser: number;
  };
  subscriptionStats?: Array<{
    subscriptionTier: string;
    _count: { id: number };
  }>;
  badgeStats?: Array<{
    badgeId: number;
    _count: { id: number };
  }>;
}

export interface RadiusConfig {
  locations: Array<{
    id: number;
    name: string;
    city?: string;
    state?: string;
    validationRadius?: number;
  }>;
  defaultRadius: number;
}



