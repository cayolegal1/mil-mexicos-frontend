import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { AdminPhoto, AdminAnalytics, User, Challenge, PaginatedResponse, RadiusConfig } from '../types';

export const useAdminPhotos = () => {
  const [photos, setPhotos] = useState<AdminPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchPhotos = async (page: number = 1, limit: number = 10) => {
    try {
      setLoading(true);
      setError(null);
      const response: PaginatedResponse<AdminPhoto> = await apiService.getPhotosForModeration(page, limit);
      setPhotos(response.data);
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch photos');
    } finally {
      setLoading(false);
    }
  };

  const approvePhoto = async (checkinId: number) => {
    try {
      await apiService.approvePhoto(checkinId);
      // Remove the approved photo from the list
      setPhotos(prev => prev.filter(photo => photo.id !== checkinId));
    } catch (err: any) {
      setError(err.message || 'Failed to approve photo');
      throw err;
    }
  };

  const rejectPhoto = async (checkinId: number, reason: string) => {
    try {
      await apiService.rejectPhoto(checkinId, reason);
      // Remove the rejected photo from the list
      setPhotos(prev => prev.filter(photo => photo.id !== checkinId));
    } catch (err: any) {
      setError(err.message || 'Failed to reject photo');
      throw err;
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  return {
    photos,
    loading,
    error,
    pagination,
    fetchPhotos,
    approvePhoto,
    rejectPhoto,
  };
};

export const useAdminAnalytics = () => {
  const [usageAnalytics, setUsageAnalytics] = useState<AdminAnalytics | null>(null);
  const [engagementAnalytics, setEngagementAnalytics] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async (startDate?: string, endDate?: string) => {
    try {
      setLoading(true);
      setError(null);
      const [usage, engagement] = await Promise.all([
        apiService.getUsageAnalytics(startDate, endDate),
        apiService.getEngagementAnalytics(startDate, endDate),
      ]);
      setUsageAnalytics(usage);
      setEngagementAnalytics(engagement);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return {
    usageAnalytics,
    engagementAnalytics,
    loading,
    error,
    fetchAnalytics,
  };
};

export const useAdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchUsers = async (page: number = 1, limit: number = 10, search?: string) => {
    try {
      setLoading(true);
      setError(null);
      const response: PaginatedResponse<User> = await apiService.getAdminUsers(page, limit, search);
      setUsers(response.data);
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const blockUser = async (userId: number, blocked: boolean, reason?: string) => {
    try {
      await apiService.blockUser(userId, blocked, reason);
      // Update the user in the list
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, isActive: !blocked } : user
      ));
    } catch (err: any) {
      setError(err.message || 'Failed to update user status');
      throw err;
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    pagination,
    fetchUsers,
    blockUser,
  };
};

export const useAdminChallenges = () => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchChallenges = async (page: number = 1, limit: number = 10) => {
    try {
      setLoading(true);
      setError(null);
      const response: PaginatedResponse<Challenge> = await apiService.getAdminChallenges(page, limit);
      setChallenges(response.data);
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch challenges');
    } finally {
      setLoading(false);
    }
  };

  const featureChallenge = async (challengeId: number, featured: boolean) => {
    try {
      await apiService.featureChallenge(challengeId, featured);
      // Update the challenge in the list
      setChallenges(prev => prev.map(challenge => 
        challenge.id === challengeId ? { ...challenge, isFeatured: featured } : challenge
      ));
    } catch (err: any) {
      setError(err.message || 'Failed to update challenge');
      throw err;
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  return {
    challenges,
    loading,
    error,
    pagination,
    fetchChallenges,
    featureChallenge,
  };
};

export const useAdminRadius = () => {
  const [radiusConfig, setRadiusConfig] = useState<RadiusConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRadiusConfig = async () => {
    try {
      setLoading(true);
      setError(null);
      const config = await apiService.getRadiusConfig();
      setRadiusConfig(config);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch radius configuration');
    } finally {
      setLoading(false);
    }
  };

  const updateLocationRadius = async (locationId: number, radius: number) => {
    try {
      await apiService.updateLocationRadius(locationId, radius);
      // Update the radius in the config
      if (radiusConfig) {
        setRadiusConfig({
          ...radiusConfig,
          locations: radiusConfig.locations.map(location =>
            location.id === locationId ? { ...location, validationRadius: radius } : location
          ),
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update radius');
      throw err;
    }
  };

  useEffect(() => {
    fetchRadiusConfig();
  }, []);

  return {
    radiusConfig,
    loading,
    error,
    fetchRadiusConfig,
    updateLocationRadius,
  };
};




