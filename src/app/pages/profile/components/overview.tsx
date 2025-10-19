import React from "react";
import styles from "../profile.module.scss";
import bg from "@/assets/images/app/profile/overview.webp";
import avatar from "@/assets/images/app/avatars/1.webp";
import { checkThin, chevronRight, starIcon } from "@/constants/SVG";
import FadeIn from "@/constants/FadeIn";
import { useAuth } from "@/contexts/AuthContext";

const Overview = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  const isPro = user.subscriptionTier !== "free";
  const profileCompletion = calculateProfileCompletion(user);

  return (
    <FadeIn>
      <div className={styles["overview"]}>
        <div className={styles["overview__bg"]}>
          <img src={bg} alt="bg" />
        </div>
        <div className={styles["overview__inner"]}>
          <div className={styles["overviewContent"]}>
            <div className={styles["overviewContent__title"]}>
              <h3>
                {user.totalXp} <span>xp</span>
              </h3>
              <p className="big">
                {isPro ? (
                  <>
                    You're a{" "}
                    <span>
                      {user.subscriptionTier === "tier1" ? "PRO" : "PREMIUM"}
                    </span>{" "}
                    member with access to detailed insights and rankings
                  </>
                ) : (
                  <>
                    Go <span>PRO</span> to unlock your ranking and get detailed
                    insights to improve your profile
                  </>
                )}
              </p>
            </div>
            <div className={styles["overviewContent__foot"]}>
              <div className={styles["overviewContent__row"]}>
                <div className={styles["overviewContent__col"]}>
                  <h4>{user.totalDistance?.toFixed(0) || 0} km</h4>
                  <p>Distance</p>
                </div>
                <div className={styles["overviewContent__col"]}>
                  <h4>{user.totalChallenges || 0}</h4>
                  <p>Challenges</p>
                </div>
                <div className={styles["overviewContent__col"]}>
                  <h4>
                    {" "}
                    {starIcon} {user.totalCheckins || 0}
                  </h4>
                  <p>Place Visited</p>
                </div>
              </div>
              {!isPro && (
                <button type="button">
                  <span>Become a Pro member</span>
                </button>
              )}
            </div>
          </div>
          <div className={styles["overviewAvatar__wrapper"]}>
            <div className={styles["overviewAvatar"]}>
              <img src={user.avatar || avatar} alt="avatar" />
            </div>
          </div>
        </div>
      </div>
      <div className={styles["info"]}>
        <div className={styles["info__row"]}>
          <div className={styles["infoItem"]}>
            <div className={styles["infoItem__top"]}>
              <h6>Leaderboard</h6>
              <div className={styles["infoItem__tag"]}>Global Ranking</div>
              <span>{chevronRight}</span>
            </div>
            <div className={styles["infoItem__main"]}>
              <span>{checkThin}</span>
              <h4>{isPro ? `#${user.level || 1}` : "Pro Required"}</h4>
            </div>
          </div>
          <div className={styles["infoItem"]}>
            <div className={styles["infoItem__top"]}>
              <h6>Profile completion</h6>
              <div className={styles["infoItem__tag"]}>high impact</div>
              <span>{chevronRight}</span>
            </div>
            <div className={styles["infoItem__main"]}>
              <span>{checkThin}</span>
              <h4>{profileCompletion}%</h4>
            </div>
          </div>
        </div>
        {!isPro && (
          <div className={styles["infoPro"]}>
            <h5>
              Go <span>Pro</span> to unlock 4 more foundational scores
            </h5>
            <button type="button">
              <span>Become a Pro member</span>
            </button>
          </div>
        )}
      </div>
    </FadeIn>
  );
};

// Helper function to calculate profile completion percentage
const calculateProfileCompletion = (user: any): number => {
  let completion = 0;
  const fields = [user.name, user.bio, user.avatar, user.location];

  const completedFields = fields.filter(
    (field) => field && field.trim() !== ""
  ).length;
  completion = Math.round((completedFields / fields.length) * 100);

  return completion;
};

export default Overview;
