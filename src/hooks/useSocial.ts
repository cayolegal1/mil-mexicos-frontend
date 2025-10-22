import { useState, useEffect, useCallback } from "react";
import { apiService } from "../services/api";

// Hook para manejar follow/unfollow de usuarios
export const useFollowButton = (userId: number) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkFollowStatus = async () => {
      try {
        const response = await apiService.isFollowing(userId);
        setIsFollowing(response.isFollowing);
      } catch (err: any) {
        console.error("Error checking follow status:", err);
      }
    };

    if (userId) {
      checkFollowStatus();
    }
  }, [userId]);

  const toggle = async () => {
    try {
      setLoading(true);
      setError(null);

      if (isFollowing) {
        await apiService.unfollowUser(userId);
        setIsFollowing(false);
      } else {
        await apiService.followUser(userId);
        setIsFollowing(true);
      }
    } catch (err: any) {
      setError(err.message || "Failed to toggle follow");
      console.error("Error toggling follow:", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    isFollowing,
    loading,
    error,
    toggle,
  };
};

// Hook para obtener estadísticas de follows
export const useFollowStats = (userId: number) => {
  const [stats, setStats] = useState<{
    followersCount: number;
    followingCount: number;
  }>({ followersCount: 0, followingCount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getFollowStats(userId);
      setStats(response);
    } catch (err: any) {
      setError(err.message || "Failed to fetch follow stats");
      console.error("Error fetching follow stats:", err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return {
    stats,
    loading,
    error,
    refetch: fetchStats,
  };
};

// Hook para obtener seguidores
export const useFollowers = (userId: number, page: number = 1, limit: number = 20) => {
  const [followers, setFollowers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFollowers = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getFollowers(userId, page, limit);
      setFollowers(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || "Failed to fetch followers");
      console.error("Error fetching followers:", err);
    } finally {
      setLoading(false);
    }
  }, [userId, page, limit]);

  useEffect(() => {
    fetchFollowers();
  }, [fetchFollowers]);

  return {
    followers,
    total,
    loading,
    error,
    refetch: fetchFollowers,
  };
};

// Hook para obtener siguiendo
export const useFollowing = (userId: number, page: number = 1, limit: number = 20) => {
  const [following, setFollowing] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFollowing = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getFollowing(userId, page, limit);
      setFollowing(response.data);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || "Failed to fetch following");
      console.error("Error fetching following:", err);
    } finally {
      setLoading(false);
    }
  }, [userId, page, limit]);

  useEffect(() => {
    fetchFollowing();
  }, [fetchFollowing]);

  return {
    following,
    total,
    loading,
    error,
    refetch: fetchFollowing,
  };
};

// Hook para comentarios de un checkin
export const useComments = (checkinId: number) => {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    if (!checkinId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getComments(checkinId);
      setComments(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch comments");
      console.error("Error fetching comments:", err);
    } finally {
      setLoading(false);
    }
  }, [checkinId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const createComment = async (content: string) => {
    try {
      setError(null);
      const newComment = await apiService.createComment(checkinId, content);
      setComments((prev) => [newComment, ...prev]);
      return newComment;
    } catch (err: any) {
      setError(err.message || "Failed to create comment");
      throw err;
    }
  };

  const updateComment = async (commentId: number, content: string) => {
    try {
      setError(null);
      const updatedComment = await apiService.updateComment(commentId, content);
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? updatedComment : c))
      );
      return updatedComment;
    } catch (err: any) {
      setError(err.message || "Failed to update comment");
      throw err;
    }
  };

  const deleteComment = async (commentId: number) => {
    try {
      setError(null);
      await apiService.deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err: any) {
      setError(err.message || "Failed to delete comment");
      throw err;
    }
  };

  return {
    comments,
    loading,
    error,
    createComment,
    updateComment,
    deleteComment,
    refetch: fetchComments,
  };
};

// Hook para likes de un checkin
export const useLikes = (checkinId: number) => {
  const [likesCount, setLikesCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLikeData = async () => {
      if (!checkinId) return;

      try {
        const [countResponse, likedResponse] = await Promise.all([
          apiService.getLikesCount(checkinId),
          apiService.hasLiked(checkinId),
        ]);

        setLikesCount(countResponse.count);
        setHasLiked(likedResponse.hasLiked);
      } catch (err: any) {
        console.error("Error fetching like data:", err);
      }
    };

    fetchLikeData();
  }, [checkinId]);

  const toggleLike = async () => {
    try {
      setLoading(true);
      setError(null);

      // Optimistic update
      const previousLiked = hasLiked;
      const previousCount = likesCount;

      setHasLiked(!hasLiked);
      setLikesCount(hasLiked ? likesCount - 1 : likesCount + 1);

      try {
        if (hasLiked) {
          await apiService.unlikeCheckin(checkinId);
        } else {
          await apiService.likeCheckin(checkinId);
        }
      } catch (err) {
        // Revert on error
        setHasLiked(previousLiked);
        setLikesCount(previousCount);
        throw err;
      }
    } catch (err: any) {
      setError(err.message || "Failed to toggle like");
      console.error("Error toggling like:", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    likesCount,
    hasLiked,
    loading,
    error,
    toggleLike,
  };
};
