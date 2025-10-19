import { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { Badge } from "../types";

export const useBadges = () => {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBadges = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getBadges();
      setBadges(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch badges");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBadges();
  }, []);

  return {
    badges,
    loading,
    error,
    refetch: fetchBadges,
  };
};

export const useMyBadges = () => {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMyBadges = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getMyBadges();
      setBadges(response.data.map((userBadge) => userBadge.badge));
    } catch (err: any) {
      setError(err.message || "Failed to fetch my badges");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBadges();
  }, []);

  return {
    badges,
    loading,
    error,
    refetch: fetchMyBadges,
  };
};
