import React from "react";
import { useFollowStats } from "../../hooks/useSocial";
import styles from "./follow-stats.module.scss";

interface FollowStatsProps {
  userId: number;
  onFollowersClick?: () => void;
  onFollowingClick?: () => void;
  className?: string;
}

const FollowStats: React.FC<FollowStatsProps> = ({
  userId,
  onFollowersClick,
  onFollowingClick,
  className,
}) => {
  const { stats, loading } = useFollowStats(userId);

  if (loading) {
    return (
      <div className={className || styles["follow-stats"]}>
        <div className={styles["stat-item"]}>
          <span className={styles["stat-value"]}>-</span>
          <span className={styles["stat-label"]}>Followers</span>
        </div>
        <div className={styles["stat-item"]}>
          <span className={styles["stat-value"]}>-</span>
          <span className={styles["stat-label"]}>Following</span>
        </div>
      </div>
    );
  }

  return (
    <div className={className || styles["follow-stats"]}>
      <div
        className={styles["stat-item"]}
        onClick={onFollowersClick}
        style={{ cursor: onFollowersClick ? "pointer" : "default" }}
      >
        <span className={styles["stat-value"]}>{stats.followersCount}</span>
        <span className={styles["stat-label"]}>Followers</span>
      </div>
      <div
        className={styles["stat-item"]}
        onClick={onFollowingClick}
        style={{ cursor: onFollowingClick ? "pointer" : "default" }}
      >
        <span className={styles["stat-value"]}>{stats.followingCount}</span>
        <span className={styles["stat-label"]}>Following</span>
      </div>
    </div>
  );
};

export default FollowStats;
