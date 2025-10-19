// Challenge related types
export interface Challenge {
  id: number;
  title: string;
  description: string;
  category: string;
  subcategory: string | null;
  difficulty: string;
  xpReward: number;
  isGeolocated: boolean;
  isFeatured: boolean;
  isActive: boolean;
  image: string | null;
  videoUrl?: string | null;
  participantsCount: number;
  completionCount: number;
  isPro: boolean;
  access: string;
  createdById: number;
  locationId: number | null;
  location?: Location;
  // New normalized fields
  totalDistance?: number | null;
  minCost?: number | null;
  maxCost?: number | null;
  bestSeason?: string | null;
  estimatedDuration?: number | null;
  // New normalized relations
  challengeRules?: ChallengeRule[];
  proTips?: ProTip[];
  destinations?: ChallengeDestination[];
  topExplorers?: ChallengeTopExplorer[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateChallengeDto {
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  difficulty: string;
  xpReward: number;
  isGeolocated: boolean;
  isFeatured?: boolean;
  isActive?: boolean;
  image?: string;
  isPro?: boolean;
  access?: string;
  locationId?: number;
}

export interface UpdateChallengeDto {
  title?: string;
  description?: string;
  category?: string;
  subcategory?: string;
  difficulty?: string;
  xpReward?: number;
  isGeolocated?: boolean;
  isFeatured?: boolean;
  isActive?: boolean;
  image?: string;
  isPro?: boolean;
  access?: string;
  locationId?: number;
}

export interface ChallengeCategory {
  category: string;
  count: number;
}

export interface ChallengeSubcategory {
  subcategory: string;
  count: number;
}

// New normalized relation types
export interface ChallengeRule {
  id: number;
  challengeId: number;
  rule: string;
  order: number;
}

export interface ProTip {
  id: number;
  challengeId: number;
  tip: string;
  order: number;
}

export interface ChallengeDestination {
  id: number;
  challengeId: number;
  name: string;
  description: string;
  imageUrl: string;
  estimatedCost: number;
  order: number;
}

export interface ChallengeTopExplorer {
  id: number;
  challengeId: number;
  userId: number;
  rank: number;
  completionTime: number;
  completedAt: Date;
  user: {
    id: number;
    name: string;
    avatar: string | null;
    level: number;
    totalXp: number;
  };
}

// Import Location type (will be defined in location.ts)
import type { Location } from "./location";
