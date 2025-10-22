import React from "react";
import styles from "../profile.module.scss";
import { chevronRight, menuIcon, starIcon, uploadIcon } from "@/constants/SVG";
import avatar from "@/assets/images/app/avatars/1.webp";
import heart from "@/assets/images/app/profile/heart.svg";
import { useAuth } from "@/contexts/AuthContext";
import { useFollowStats } from "@/hooks/useSocial";

const Head = () => {
  const { user } = useAuth();
  const { stats } = useFollowStats(user?.id || 0);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className={styles["profileTop"]}>
        <div className={styles["user"]}>
          <div className={styles["user__avatar"]}>
            <img src={user.avatar || avatar} alt="avatar" />
            <span></span>
          </div>
          <div className={styles["user__name"]}>
            <div className={styles["user__tag"]}>
              {user.subscriptionTier === "free"
                ? "Free User"
                : user.subscriptionTier === "tier1"
                ? "Pro User"
                : "Premium User"}{" "}
              {chevronRight}
            </div>
            <div className={styles["user__info"]}>
              <p>
                <b>{stats.followingCount} </b>
                following
              </p>
              <p>
                <b>{stats.followersCount} </b>
                followers
              </p>
            </div>
          </div>
        </div>
        <div className={styles["profileTop__buttons"]}>
          <label className={styles["check"]}>
            <p>Public Profile</p>
            <div className={styles["check__box"]}>
              <input type="checkbox" checked={user.isPublic} readOnly />
              <span></span>
            </div>
          </label>
          <button type="button">{menuIcon}</button>
          <button type="button">{uploadIcon}</button>
        </div>
      </div>
      <div className={styles["profile__row"]}>
        <div className={styles["profileContent"]}>
          <h3 className="big">{user.name}</h3>
          <p>
            {user.bio ||
              "Adventure seeker exploring Mexico's hidden gems 🇲🇽 Passionate about cenotes, ancient pyramids, and authentic local food. Always planning my next Mexican adventure!"}
          </p>
        </div>
        <div className={styles["profileInfo"]}>
          <div className={styles["profileScore"]}>
            <h6>Discovery score</h6>
            <div className={styles["profileScore__row"]}>
              <h4>
                {user.totalXp} <span>xp</span>
              </h4>
              <div className={styles["profileScore__icon"]}>
                <img src={heart} alt="heart" />
              </div>
            </div>
          </div>
          <div className={styles["profileInfo__row"]}>
            <div className={styles["profileInfo__col"]}>
              <h4>{user.totalDistance?.toFixed(0) || 0} km</h4>
              <p>Distance</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4>{user.totalChallenges || 0}</h4>
              <p>Challenges</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4>
                {" "}
                {starIcon} {user.totalCheckins || 0}
              </h4>
              <p>Place Visited</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Head;
