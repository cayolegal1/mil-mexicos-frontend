// User related types
export interface User {
  id: number;
  email: string;
  googleId: string | null;
  facebookId: string | null;
  tiktokId: string | null;
  name: string;
  password: string | null;
  avatar: string | null;
  bio: string | null;
  location: string | null;
  subscriptionTier: string;
  totalXp: number;
  level: number;
  isActive: boolean;
  isVerified: boolean;
  isPro: boolean;
  subscriptionEndsAt: Date | null;
  totalDistance: number;
  totalCheckins: number;
  totalChallenges: number;
  isPublic: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  following?: number;
  followers?: number;
}

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  bio?: string;
  location?: string;
  isActive?: boolean;
  isVerified?: boolean;
  isPro?: boolean;
  isPublic?: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}
