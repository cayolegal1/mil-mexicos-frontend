import React from "react";
import styles from "../stats.module.scss";
import { checkIcon, checkThin, chevronRight } from "@/constants/SVG";
import { useLeaderboard } from "../../../../hooks/useUsers";
import { useAuth } from "../../../../contexts/AuthContext";
import { User } from "../../../../types";
interface LeaderboardItemProps {
  user: User;
  rank: number;
}

const LeaderboardItem: React.FC<LeaderboardItemProps> = ({ user, rank }) => {
  return (
    <div className={styles["leadItem"]}>
      <div className={styles["leadItem__rate"]}>
        <span>{rank}</span>
      </div>
      <div className={styles["leadItem__avatar"]}>
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} />
        ) : (
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#f0f0f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#666",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            {user.name.charAt(0)}
          </div>
        )}
      </div>
      <div className={styles["leadItem__name"]}>
        <h6>
          {user.name} <b>{user.totalXp} XP</b>
        </h6>
        <p>
          Level {user.level} • {user.location || "Mexico"}
        </p>
      </div>
    </div>
  );
};
const Leaderboard = () => {
  const { leaderboard, loading, error } = useLeaderboard(10);
  const { user } = useAuth();

  if (loading) {
    return (
      <div className={styles["lead"]}>
        <div className={styles["lead__title"]}>
          <h6>Leaderboard</h6>
        </div>
        <div className={styles["lead__col"]}>
          <div>Loading leaderboard...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles["lead"]}>
        <div className={styles["lead__title"]}>
          <h6>Leaderboard</h6>
        </div>
        <div className={styles["lead__col"]}>
          <div>Error loading leaderboard: {error}</div>
        </div>
      </div>
    );
  }

  const getUserRank = () => {
    if (!user || !leaderboard) return 0;
    const userIndex = leaderboard.findIndex((u) => u.id === user.id);
    return userIndex >= 0 ? userIndex + 1 : 0;
  };

  return (
    <div className={styles["lead"]}>
      <div className={styles["lead__title"]}>
        <h6>Leaderboard</h6>
      </div>
      <div className={styles["lead__col"]}>
        {leaderboard.length === 0 ? (
          <div>No leaderboard data available</div>
        ) : (
          leaderboard.map((user, index) => {
            return (
              <LeaderboardItem user={user} rank={index + 1} key={user.id} />
            );
          })
        )}
      </div>
      <div className={styles["leadFoot"]}>
        <div className={styles["infoItem"]}>
          <div className={styles["infoItem__top"]}>
            <h6>Your Leaderboard</h6>
            <div className={styles["infoItem__tag"]}>Global Ranking</div>
            <span>{chevronRight}</span>
          </div>
          <div className={styles["infoItem__main"]}>
            <span>{checkThin}</span>
            <h4>#{getUserRank() || "N/A"}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
