import React from "react";
import styles from "../profile.module.scss";
import { checkGreen, locked, unlocked } from "@/constants/SVG";
import classNames from "classnames";
import FadeIn from "@/constants/FadeIn";
import { useMyBadges, useBadges } from "../../../../hooks/useBadges";
import { Badge, UserBadge } from "../../../../types";
interface AchieveItemProps {
  badge: Badge;
  isEarned: boolean;
}

const AchieveItem: React.FC<AchieveItemProps> = ({ badge, isEarned }) => {
  const getStatus = () => {
    if (isEarned) return "completed";
    return "locked";
  };

  const status = getStatus();

  return (
    <div className={classNames(styles["achieveItem"], styles[status])}>
      <div className={styles["achieveItem__inner"]}>
        <div className={styles["achieveItem__image"]}>
          {badge.icon ? (
            <img src={badge.icon} alt={badge.name} />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#f0f0f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#666",
              }}
            >
              {badge.name.charAt(0)}
            </div>
          )}
          {status === "completed" && checkGreen}
          {status === "locked" && locked}
        </div>
        <div className={styles["achieveItem__content"]}>
          <h4>{badge.name}</h4>
          <p>{badge.description}</p>
        </div>
        <div className={styles["achieveItem__foot"]}>
          <h4>
            {badge.xpReward} <span>xp</span>{" "}
          </h4>
          <p>{isEarned ? "Earned" : "Not earned yet"}</p>
        </div>
      </div>
    </div>
  );
};
const Achievements = () => {
  const {
    badges: myBadges,
    loading: myBadgesLoading,
    error: myBadgesError,
  } = useMyBadges();
  const {
    badges: allBadges,
    loading: allBadgesLoading,
    error: allBadgesError,
  } = useBadges();

  const loading = myBadgesLoading || allBadgesLoading;
  const error = myBadgesError || allBadgesError;

  if (loading) {
    return (
      <FadeIn className={styles["achieve__wrapper"]}>
        <div className={styles["achieve"]}>
          <div className={styles["achieve__title"]}>
            <h4>Your Achievements</h4>
          </div>
          <div className={styles["achieve__content"]}>
            <div>Loading achievements...</div>
          </div>
        </div>
      </FadeIn>
    );
  }

  if (error) {
    return (
      <FadeIn className={styles["achieve__wrapper"]}>
        <div className={styles["achieve"]}>
          <div className={styles["achieve__title"]}>
            <h4>Your Achievements</h4>
          </div>
          <div className={styles["achieve__content"]}>
            <div>Error loading achievements: {error}</div>
          </div>
        </div>
      </FadeIn>
    );
  }

  // Create a map of earned badges for quick lookup
  const earnedBadgeIds = new Set(myBadges.map((badge) => badge.id));

  return (
    <FadeIn className={styles["achieve__wrapper"]}>
      <div className={styles["achieve"]}>
        <div className={styles["achieve__title"]}>
          <h4>Your Achievements</h4>
          <p>
            {myBadges.length} of {allBadges.length} badges earned
          </p>
        </div>
        <div className={styles["achieve__content"]}>
          <div className={styles["achieve__row"]}>
            {allBadges.length === 0 ? (
              <div>No achievements available</div>
            ) : (
              allBadges.map((badge) => {
                const isEarned = earnedBadgeIds.has(badge.id);
                return (
                  <AchieveItem
                    badge={badge}
                    isEarned={isEarned}
                    key={badge.id}
                  />
                );
              })
            )}
          </div>
          <div className={styles["achieve__foot"]}>
            <button type="button">Load More</button>
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

export default Achievements;
