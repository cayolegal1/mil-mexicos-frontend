// Badge related types
export interface Badge {
  id: number;
  name: string;
  description: string;
  image: string;
  icon?: string;
  category: string;
  xpReward: number;
  challengeId: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBadgeDto {
  name: string;
  description: string;
  image: string;
  category: string;
  xpReward: number;
  challengeId?: number;
}

export interface UpdateBadgeDto {
  name?: string;
  description?: string;
  image?: string;
  category?: string;
  xpReward?: number;
  challengeId?: number;
}

export interface BadgeCategory {
  category: string;
  count: number;
}

export interface UserBadge {
  id: number;
  userId: number;
  badgeId?: number | null;
  badgeRankId?: number | null;
  challengeBadgeRankId?: number | null;
  vehicleBadgeId?: number | null;
  stateBadgeId?: number | null;
  achievementBadgeId?: number | null;
  level: number;
  progress: number;
  earnedAt: Date;
  badge?: Badge;
  badgeRank?: BadgeRank;
  challengeBadgeRank?: ChallengeBadgeRank;
  vehicleBadge?: VehicleBadge;
  stateBadge?: StateBadge;
  achievementBadge?: AchievementBadge;
}

// New normalized badge types
export interface BadgeRank {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  minLocations: number;
  maxLocations: number;
  tier: number;
}

export interface ChallengeBadgeRank {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  minChallenges: number;
  maxChallenges: number;
  tier: number;
}

export interface VehicleBadge {
  id: number;
  vehicleType: string;
  icon: string;
  description: string;
  pointsPerUse: number;
  maxLevel: number;
}

export interface StateBadge {
  id: number;
  stateName: string;
  abbreviation: string;
  icon: string;
  description: string;
  maxLevel: number;
}

export interface AchievementBadge {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirements: string;
}
