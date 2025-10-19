import { useState, useEffect } from "react";
import { apiService } from "../services/api";
import {
  Challenge,
  User,
  Location,
  Checkin,
  CreateChallengeDto,
  CreateLocationDto,
} from "../types";

// Admin hooks for managing the platform
export const useAdminChallenges = () => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchChallenges = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getChallenges();
      setChallenges(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch challenges");
    } finally {
      setLoading(false);
    }
  };

  const createChallenge = async (challengeData: CreateChallengeDto) => {
    try {
      const newChallenge = await apiService.createChallenge(challengeData);
      setChallenges((prev) => [newChallenge, ...prev]);
      return newChallenge;
    } catch (err: any) {
      setError(err.message || "Failed to create challenge");
      throw err;
    }
  };

  const updateChallenge = async (
    id: number,
    challengeData: Partial<Challenge>
  ) => {
    try {
      const updatedChallenge = await apiService.updateChallenge(
        id,
        challengeData
      );
      setChallenges((prev) =>
        prev.map((challenge) =>
          challenge.id === id ? updatedChallenge : challenge
        )
      );
      return updatedChallenge;
    } catch (err: any) {
      setError(err.message || "Failed to update challenge");
      throw err;
    }
  };

  const deleteChallenge = async (id: number) => {
    try {
      await apiService.deleteChallenge(id);
      setChallenges((prev) => prev.filter((challenge) => challenge.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete challenge");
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
    refetch: fetchChallenges,
    createChallenge,
    updateChallenge,
    deleteChallenge,
  };
};

export const useAdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getUsers();
      setUsers(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id: number, userData: Partial<User>) => {
    try {
      const updatedUser = await apiService.updateUser(id, userData);
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? updatedUser : user))
      );
      return updatedUser;
    } catch (err: any) {
      setError(err.message || "Failed to update user");
      throw err;
    }
  };

  const deleteUser = async (id: number) => {
    try {
      await apiService.deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete user");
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
    refetch: fetchUsers,
    updateUser,
    deleteUser,
  };
};

export const useAdminLocations = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getLocations();
      setLocations(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch locations");
    } finally {
      setLoading(false);
    }
  };

  const createLocation = async (locationData: CreateLocationDto) => {
    try {
      const newLocation = await apiService.createLocation(locationData);
      setLocations((prev) => [newLocation, ...prev]);
      return newLocation;
    } catch (err: any) {
      setError(err.message || "Failed to create location");
      throw err;
    }
  };

  const updateLocation = async (
    id: number,
    locationData: Partial<Location>
  ) => {
    try {
      const updatedLocation = await apiService.updateLocation(id, locationData);
      setLocations((prev) =>
        prev.map((location) =>
          location.id === id ? updatedLocation : location
        )
      );
      return updatedLocation;
    } catch (err: any) {
      setError(err.message || "Failed to update location");
      throw err;
    }
  };

  const deleteLocation = async (id: number) => {
    try {
      await apiService.deleteLocation(id);
      setLocations((prev) => prev.filter((location) => location.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete location");
      throw err;
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  return {
    locations,
    loading,
    error,
    refetch: fetchLocations,
    createLocation,
    updateLocation,
    deleteLocation,
  };
};

export const useAdminCheckins = () => {
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCheckins = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getCheckins();
      setCheckins(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch checkins");
    } finally {
      setLoading(false);
    }
  };

  const verifyCheckin = async (id: number, isVerified: boolean) => {
    try {
      const updatedCheckin = await apiService.verifyCheckin(id, isVerified);
      setCheckins((prev) =>
        prev.map((checkin) => (checkin.id === id ? updatedCheckin : checkin))
      );
      return updatedCheckin;
    } catch (err: any) {
      setError(err.message || "Failed to verify checkin");
      throw err;
    }
  };

  const deleteCheckin = async (id: number) => {
    try {
      await apiService.deleteCheckin(id);
      setCheckins((prev) => prev.filter((checkin) => checkin.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete checkin");
      throw err;
    }
  };

  useEffect(() => {
    fetchCheckins();
  }, []);

  return {
    checkins,
    loading,
    error,
    refetch: fetchCheckins,
    verifyCheckin,
    deleteCheckin,
  };
};

// Main admin hook that combines all admin functionality
export const useAdmin = () => {
  const [usageAnalytics, setUsageAnalytics] = useState<any>(null);
  const [engagementAnalytics, setEngagementAnalytics] = useState<any>(null);
  const [photosForModeration, setPhotosForModeration] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsageAnalytics = async () => {
    try {
      const response = await apiService.getUsageAnalytics();
      setUsageAnalytics(response);
    } catch (err: any) {
      console.error("Failed to fetch usage analytics:", err);
    }
  };

  const fetchEngagementAnalytics = async () => {
    try {
      const response = await apiService.getEngagementAnalytics();
      setEngagementAnalytics(response);
    } catch (err: any) {
      console.error("Failed to fetch engagement analytics:", err);
    }
  };

  const fetchPhotosForModeration = async () => {
    try {
      const response = await apiService.getPhotosForModeration();
      setPhotosForModeration(response.data);
    } catch (err: any) {
      console.error("Failed to fetch photos for moderation:", err);
    }
  };

  const approvePhoto = async (checkinId: number) => {
    try {
      await apiService.approvePhoto(checkinId);
      setPhotosForModeration((prev) =>
        prev.filter((photo) => photo.checkinId !== checkinId)
      );
    } catch (err: any) {
      setError(err.message || "Failed to approve photo");
      throw err;
    }
  };

  const rejectPhoto = async (checkinId: number, reason: string) => {
    try {
      await apiService.rejectPhoto(checkinId, reason);
      setPhotosForModeration((prev) =>
        prev.filter((photo) => photo.checkinId !== checkinId)
      );
    } catch (err: any) {
      setError(err.message || "Failed to reject photo");
      throw err;
    }
  };

  const blockUser = async (userId: number, reason: string) => {
    try {
      await apiService.blockUser(userId, true, reason);
    } catch (err: any) {
      setError(err.message || "Failed to block user");
      throw err;
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        await Promise.all([
          fetchUsageAnalytics(),
          fetchEngagementAnalytics(),
          fetchPhotosForModeration(),
        ]);
      } catch (err: any) {
        setError(err.message || "Failed to fetch admin data");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return {
    usageAnalytics,
    engagementAnalytics,
    photosForModeration,
    loading,
    error,
    approvePhoto,
    rejectPhoto,
    blockUser,
    refetch: () => {
      fetchUsageAnalytics();
      fetchEngagementAnalytics();
      fetchPhotosForModeration();
    },
  };
};
