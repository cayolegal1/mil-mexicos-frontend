import React from "react";
import styles from "../user-profile.module.scss";
import { chevronRight, starIcon } from "@/constants/SVG";
import avatar from "@/assets/images/app/avatars/5.webp";
import heart from "@/assets/images/app/profile/heart.svg";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useFollowButton, useFollowStats } from "@/hooks/useSocial";
import { useAuth } from "@/contexts/AuthContext";

interface HeadProps {
  userId: number;
  userData: any;
}

const Head: React.FC<HeadProps> = ({ userId, userData }) => {
  const { user: currentUser } = useAuth();
  const { isFollowing, loading, toggle } = useFollowButton(userId);
  const { stats } = useFollowStats(userId);

  const isOwnProfile = currentUser?.id === userId;

  return (
    <>
      <div className={styles["profileTop"]}>
        <div className={styles["user"]}>
          <div className={styles["user__avatar"]}>
            <img src={userData?.avatar || avatar} alt="avatar" />
            <span></span>
          </div>
          <div className={styles["user__name"]}>
            <div className={styles["user__tag"]}>
              Active Traveling {chevronRight}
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
        {!isOwnProfile && (
          <div className={styles["profileTop__row"]}>
            <CustomButton
              title={"Get in touch"}
              styleType={"uniq"}
              onClick={() => {}}
            />
            <CustomButton
              title={loading ? "..." : isFollowing ? "Following" : "Follow"}
              styleType={"uniqDark"}
              onClick={toggle}
              disabled={loading}
            />
          </div>
        )}
      </div>
      <div className={styles["profile__row"]}>
        <div className={styles["profileContent"]}>
          <h3 className="big">{userData?.name || "User"}</h3>
          <p>
            {userData?.bio ||
              "Passionate about cenotes, ancient pyramids, and authentic local food. Always planning my next Mexican adventure!"}
          </p>
        </div>
        <div className={styles["profileInfo"]}>
          <div className={styles["profileScore"]}>
            <h6>Discovery score</h6>
            <div className={styles["profileScore__row"]}>
              <h4>
                {userData?.totalXp || 0} <span>xp</span>
              </h4>
              <div className={styles["profileScore__icon"]}>
                <img src={heart} alt="heart" />
              </div>
            </div>
          </div>
          <div className={styles["profileInfo__row"]}>
            <div className={styles["profileInfo__col"]}>
              <h4>{userData?.totalDistance?.toFixed(0) || 0} km</h4>
              <p>Distance</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4>{userData?.totalChallenges || 0}</h4>
              <p>Challenges</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4>
                {" "}
                {starIcon} {userData?.totalCheckins || 0}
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
