// API service for backend communication
import { API_CONFIG } from "../config/api";
import type {
  User,
  CreateUserDto,
  UpdateUserDto,
  LoginDto,
  RegisterDto,
  AuthResponse,
  Challenge,
  CreateChallengeDto,
  UpdateChallengeDto,
  ChallengeCategory,
  ChallengeSubcategory,
  Location,
  CreateLocationDto,
  UpdateLocationDto,
  Checkin,
  CreateCheckinDto,
  UpdateCheckinDto,
  VerifyCheckinDto,
  Badge,
  CreateBadgeDto,
  UpdateBadgeDto,
  BadgeCategory,
  UserBadge,
  Notification,
  CreateNotificationDto,
  UnreadCountResponse,
  UploadResponse,
  ApiResponse,
  PaginatedResponse,
  ErrorResponse,
  Subscription,
  CreateSubscriptionDto,
  SubscriptionTier,
  BillingCycle,
  CheckoutSession,
  PricingInfo,
  AdminPhoto,
  AdminAnalytics,
} from "../types";

const API_BASE_URL = API_CONFIG.BASE_URL;

class ApiService {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;

    const defaultOptions: RequestInit = {
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Important for HTTP-only cookies
    };

    const config = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      // Handle empty responses
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      }

      return {} as T;
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async register(data: RegisterDto): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<ApiResponse> {
    return this.request<ApiResponse>("/auth/logout", {
      method: "POST",
    });
  }

  async getProfile(): Promise<User> {
    return this.request<User>("/auth/profile");
  }

  async refreshToken(): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/refresh", {
      method: "POST",
    });
  }

  // Google OAuth
  async googleAuth(): Promise<void> {
    // Redirect to backend Google OAuth endpoint
    window.location.href = `${this.baseURL}/auth/google`;
  }

  // Users endpoints
  async getUsers(): Promise<PaginatedResponse<User>> {
    return this.request<PaginatedResponse<User>>("/users");
  }

  async getUserById(id: number): Promise<User> {
    return this.request<User>(`/users/${id}`);
  }

  async getLeaderboard(limit?: number): Promise<PaginatedResponse<User>> {
    const params = limit ? `?limit=${limit}` : "";
    return this.request<PaginatedResponse<User>>(`/users/leaderboard${params}`);
  }

  // Challenges endpoints
  async getChallenges(): Promise<PaginatedResponse<Challenge>> {
    return this.request<PaginatedResponse<Challenge>>("/challenges");
  }

  async getChallengeById(id: number): Promise<Challenge> {
    return this.request<Challenge>(`/challenges/${id}`);
  }

  async createChallenge(data: CreateChallengeDto): Promise<Challenge> {
    return this.request<Challenge>("/challenges", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateChallenge(
    id: number,
    data: UpdateChallengeDto
  ): Promise<Challenge> {
    return this.request<Challenge>(`/challenges/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteChallenge(id: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/challenges/${id}`, {
      method: "DELETE",
    });
  }

  async getChallengeCategories(): Promise<string[]> {
    return this.request<string[]>("/challenges/categories");
  }

  async getChallengeSubcategories(category: string): Promise<string[]> {
    return this.request<string[]>(
      `/challenges/categories/${category}/subcategories`
    );
  }

  // Checkins endpoints
  async getCheckins(): Promise<PaginatedResponse<Checkin>> {
    return this.request<PaginatedResponse<Checkin>>("/checkins");
  }

  async getCheckinById(id: number): Promise<Checkin> {
    return this.request<Checkin>(`/checkins/${id}`);
  }

  async getUserCheckins(userId: number): Promise<PaginatedResponse<Checkin>> {
    return this.request<PaginatedResponse<Checkin>>(`/checkins/user/${userId}`);
  }

  async getChallengeCheckins(
    challengeId: number
  ): Promise<PaginatedResponse<Checkin>> {
    return this.request<PaginatedResponse<Checkin>>(
      `/checkins/challenge/${challengeId}`
    );
  }

  async createCheckin(data: CreateCheckinDto): Promise<Checkin> {
    return this.request<Checkin>("/checkins", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async createCheckinWithImage(data: {
    challengeId: number;
    latitude?: number;
    longitude?: number;
    transportMode?: string;
    notes?: string;
    image?: string;
    isAutoApproved?: boolean;
    approvalConfidence?: number;
  }): Promise<Checkin> {
    return this.request<Checkin>("/checkins/with-image", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async validateLocation(data: {
    challengeId: number;
    latitude: number;
    longitude: number;
  }): Promise<{
    isValid: boolean;
    distance: number;
    requiredRadius: number;
    challengeName: string;
    locationName?: string;
  }> {
    return this.request("/checkins/validate-location", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async uploadCheckinPhoto(file: File): Promise<{
    url: string;
    isAutoApproved: boolean;
    confidence: number;
  }> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${this.baseURL}/upload/checkin-image`, {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to upload image");
    }

    return await response.json();
  }

  async uploadAvatar(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${this.baseURL}/upload/avatar`, {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to upload avatar");
    }

    return await response.json();
  }

  async uploadFile(file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append("file", file);

    const url = `${this.baseURL}/upload`;

    const response = await fetch(url, {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return await response.json();
  }

  async updateCheckin(id: number, data: UpdateCheckinDto): Promise<Checkin> {
    return this.request<Checkin>(`/checkins/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteCheckin(id: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/checkins/${id}`, {
      method: "DELETE",
    });
  }

  async verifyCheckin(id: number, isVerified: boolean): Promise<Checkin> {
    return this.request<Checkin>(`/checkins/${id}/verify`, {
      method: "POST",
      body: JSON.stringify({ isVerified }),
    });
  }

  // Badges endpoints
  async getBadges(): Promise<PaginatedResponse<Badge>> {
    return this.request<PaginatedResponse<Badge>>("/badges");
  }

  async getBadgeById(id: number): Promise<Badge> {
    return this.request<Badge>(`/badges/${id}`);
  }

  async getUserBadges(userId: number): Promise<PaginatedResponse<UserBadge>> {
    return this.request<PaginatedResponse<UserBadge>>(`/badges/user/${userId}`);
  }

  async getMyBadges(): Promise<PaginatedResponse<UserBadge>> {
    return this.request<PaginatedResponse<UserBadge>>("/badges/my-badges");
  }

  async createBadge(data: CreateBadgeDto): Promise<Badge> {
    return this.request<Badge>("/badges", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateBadge(id: number, data: UpdateBadgeDto): Promise<Badge> {
    return this.request<Badge>(`/badges/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteBadge(id: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/badges/${id}`, {
      method: "DELETE",
    });
  }

  async getBadgeCategories(): Promise<string[]> {
    return this.request<string[]>("/badges/categories");
  }

  // New normalized badge endpoints
  async getMyBadgeProgress(): Promise<any> {
    return this.request<any>("/badges/my-progress");
  }

  async getLocationBadgeRanks(): Promise<any[]> {
    return this.request<any[]>("/badges/ranks/location");
  }

  async getChallengeBadgeRanks(): Promise<any[]> {
    return this.request<any[]>("/badges/ranks/challenge");
  }

  async getVehicleBadges(): Promise<any[]> {
    return this.request<any[]>("/badges/vehicles");
  }

  async getStateBadges(): Promise<any[]> {
    return this.request<any[]>("/badges/states");
  }

  async getAchievementBadges(): Promise<any[]> {
    return this.request<any[]>("/badges/achievements");
  }

  async getBadgeLeaderboard(id: number): Promise<PaginatedResponse<User>> {
    return this.request<PaginatedResponse<User>>(`/badges/${id}/leaderboard`);
  }

  // Notifications endpoints
  async getNotifications(): Promise<PaginatedResponse<Notification>> {
    return this.request<PaginatedResponse<Notification>>("/notifications");
  }

  async getUnreadCount(): Promise<UnreadCountResponse> {
    return this.request<UnreadCountResponse>("/notifications/unread-count");
  }

  async markAsRead(id: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/notifications/${id}/read`, {
      method: "POST",
    });
  }

  async markAllAsRead(): Promise<ApiResponse> {
    return this.request<ApiResponse>("/notifications/mark-all-read", {
      method: "POST",
    });
  }

  async deleteNotification(id: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/notifications/${id}`, {
      method: "DELETE",
    });
  }

  // Admin endpoints (challenge methods already exist above)

  async updateUser(id: number, data: UpdateUserDto): Promise<User> {
    return this.request<User>(`/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteUser(id: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/users/${id}`, {
      method: "DELETE",
    });
  }

  async getLocations(): Promise<PaginatedResponse<Location>> {
    return this.request<PaginatedResponse<Location>>("/locations");
  }

  async createLocation(data: CreateLocationDto): Promise<Location> {
    return this.request<Location>("/locations", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateLocation(id: number, data: UpdateLocationDto): Promise<Location> {
    return this.request<Location>(`/locations/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteLocation(id: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/locations/${id}`, {
      method: "DELETE",
    });
  }

  // Subscription endpoints
  async createCheckoutSession(
    tier: SubscriptionTier,
    billingCycle: BillingCycle
  ): Promise<CheckoutSession> {
    return this.request<CheckoutSession>("/subscriptions/checkout", {
      method: "POST",
      body: JSON.stringify({ tier, billingCycle }),
    });
  }

  async getCurrentSubscription(): Promise<Subscription> {
    return this.request<Subscription>("/subscriptions/current");
  }

  async cancelSubscription(): Promise<ApiResponse> {
    return this.request<ApiResponse>("/subscriptions/cancel", {
      method: "DELETE",
    });
  }

  async getPricing(): Promise<PricingInfo> {
    return this.request<PricingInfo>("/subscriptions/pricing");
  }

  // Admin endpoints
  async getPhotosForModeration(
    page?: number,
    limit?: number
  ): Promise<PaginatedResponse<AdminPhoto>> {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    const queryString = params.toString();
    return this.request<PaginatedResponse<AdminPhoto>>(
      `/admin/moderate-photos${queryString ? `?${queryString}` : ""}`
    );
  }

  async approvePhoto(checkinId: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(
      `/admin/moderate-photos/${checkinId}/approve`,
      {
        method: "POST",
      }
    );
  }

  async rejectPhoto(checkinId: number, reason: string): Promise<ApiResponse> {
    return this.request<ApiResponse>(
      `/admin/moderate-photos/${checkinId}/reject`,
      {
        method: "POST",
        body: JSON.stringify({ reason }),
      }
    );
  }

  async getRadiusConfig(): Promise<any> {
    return this.request<any>("/admin/config-radius");
  }

  async updateLocationRadius(
    locationId: number,
    radius: number
  ): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/admin/config-radius/${locationId}`, {
      method: "PATCH",
      body: JSON.stringify({ radius }),
    });
  }

  async getUsageAnalytics(
    startDate?: string,
    endDate?: string
  ): Promise<AdminAnalytics> {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    const queryString = params.toString();
    return this.request<AdminAnalytics>(
      `/admin/analytics/usage${queryString ? `?${queryString}` : ""}`
    );
  }

  async getEngagementAnalytics(
    startDate?: string,
    endDate?: string
  ): Promise<AdminAnalytics> {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    const queryString = params.toString();
    return this.request<AdminAnalytics>(
      `/admin/analytics/engagement${queryString ? `?${queryString}` : ""}`
    );
  }

  async getAdminUsers(
    page?: number,
    limit?: number,
    search?: string
  ): Promise<PaginatedResponse<User>> {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    if (search) params.append("search", search);
    const queryString = params.toString();
    return this.request<PaginatedResponse<User>>(
      `/admin/users${queryString ? `?${queryString}` : ""}`
    );
  }

  async blockUser(
    userId: number,
    blocked: boolean,
    reason?: string
  ): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/admin/users/${userId}/block`, {
      method: "PATCH",
      body: JSON.stringify({ blocked, reason }),
    });
  }

  async getAdminChallenges(
    page?: number,
    limit?: number
  ): Promise<PaginatedResponse<Challenge>> {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    const queryString = params.toString();
    return this.request<PaginatedResponse<Challenge>>(
      `/admin/challenges${queryString ? `?${queryString}` : ""}`
    );
  }

  async featureChallenge(
    challengeId: number,
    featured: boolean
  ): Promise<ApiResponse> {
    return this.request<ApiResponse>(
      `/admin/challenges/${challengeId}/feature`,
      {
        method: "PATCH",
        body: JSON.stringify({ featured }),
      }
    );
  }

  // Social - Follows endpoints
  async followUser(userId: number): Promise<any> {
    return this.request<any>(`/users/${userId}/follow`, {
      method: "POST",
    });
  }

  async unfollowUser(userId: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/users/${userId}/unfollow`, {
      method: "DELETE",
    });
  }

  async getFollowers(
    userId: number,
    page?: number,
    limit?: number
  ): Promise<PaginatedResponse<any>> {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    const queryString = params.toString();
    return this.request<PaginatedResponse<any>>(
      `/users/${userId}/followers${queryString ? `?${queryString}` : ""}`
    );
  }

  async getFollowing(
    userId: number,
    page?: number,
    limit?: number
  ): Promise<PaginatedResponse<any>> {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    const queryString = params.toString();
    return this.request<PaginatedResponse<any>>(
      `/users/${userId}/following${queryString ? `?${queryString}` : ""}`
    );
  }

  async isFollowing(userId: number): Promise<{ isFollowing: boolean }> {
    return this.request<{ isFollowing: boolean }>(
      `/users/${userId}/is-following`
    );
  }

  async getFollowStats(
    userId: number
  ): Promise<{ followersCount: number; followingCount: number }> {
    return this.request<{ followersCount: number; followingCount: number }>(
      `/users/${userId}/follow-stats`
    );
  }

  // Social - Comments endpoints
  async createComment(checkinId: number, content: string): Promise<any> {
    return this.request<any>(`/checkins/${checkinId}/comments`, {
      method: "POST",
      body: JSON.stringify({ content }),
    });
  }

  async getComments(
    checkinId: number,
    page?: number,
    limit?: number
  ): Promise<PaginatedResponse<any>> {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    const queryString = params.toString();
    return this.request<PaginatedResponse<any>>(
      `/checkins/${checkinId}/comments${queryString ? `?${queryString}` : ""}`
    );
  }

  async updateComment(commentId: number, content: string): Promise<any> {
    return this.request<any>(`/comments/${commentId}`, {
      method: "PATCH",
      body: JSON.stringify({ content }),
    });
  }

  async deleteComment(commentId: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/comments/${commentId}`, {
      method: "DELETE",
    });
  }

  async getCommentById(commentId: number): Promise<any> {
    return this.request<any>(`/comments/${commentId}`);
  }

  // Social - Likes endpoints
  async likeCheckin(checkinId: number): Promise<any> {
    return this.request<any>(`/checkins/${checkinId}/like`, {
      method: "POST",
    });
  }

  async unlikeCheckin(checkinId: number): Promise<ApiResponse> {
    return this.request<ApiResponse>(`/checkins/${checkinId}/unlike`, {
      method: "DELETE",
    });
  }

  async getLikes(
    checkinId: number,
    page?: number,
    limit?: number
  ): Promise<PaginatedResponse<any>> {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    const queryString = params.toString();
    return this.request<PaginatedResponse<any>>(
      `/checkins/${checkinId}/likes${queryString ? `?${queryString}` : ""}`
    );
  }

  async hasLiked(checkinId: number): Promise<{ hasLiked: boolean }> {
    return this.request<{ hasLiked: boolean }>(
      `/checkins/${checkinId}/has-liked`
    );
  }

  async getLikesCount(checkinId: number): Promise<{ count: number }> {
    return this.request<{ count: number }>(
      `/checkins/${checkinId}/likes-count`
    );
  }

  // Health check
  async healthCheck(): Promise<ApiResponse> {
    return this.request<ApiResponse>("/health");
  }
}

export const apiService = new ApiService();
export default apiService;
