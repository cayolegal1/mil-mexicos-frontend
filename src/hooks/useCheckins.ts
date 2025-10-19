import { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { Checkin } from "../types";

export const useCheckins = () => {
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

  useEffect(() => {
    fetchCheckins();
  }, []);

  const createCheckin = async (checkinData: any) => {
    try {
      const newCheckin = await apiService.createCheckin(checkinData);
      setCheckins((prev) => [newCheckin, ...prev]);
      return newCheckin;
    } catch (err: any) {
      setError(err.message || "Failed to create checkin");
      throw err;
    }
  };

  return {
    checkins,
    loading,
    error,
    refetch: fetchCheckins,
    createCheckin,
  };
};

export const useUserCheckins = (userId: number) => {
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserCheckins = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getUserCheckins(userId);
      setCheckins(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch user checkins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchUserCheckins();
    }
  }, [userId]);

  return {
    checkins,
    loading,
    error,
    refetch: fetchUserCheckins,
  };
};
