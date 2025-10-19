import { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { Challenge } from "../types";

export const useChallenges = () => {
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

  useEffect(() => {
    fetchChallenges();
  }, []);

  return {
    challenges,
    loading,
    error,
    refetch: fetchChallenges,
  };
};

export const useChallenge = (id: number) => {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchChallenge = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getChallengeById(id);
      setChallenge(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch challenge");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchChallenge();
    }
  }, [id]);

  return {
    challenge,
    loading,
    error,
    refetch: fetchChallenge,
  };
};
