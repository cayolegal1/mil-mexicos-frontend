import React from "react";
import styles from "../profile.module.scss";
import {
  clockIcon,
  dribbble,
  infoIcon,
  lightIcon,
  linkedin,
  locationNew,
  padlockIcon,
  shieldCheck,
  twitter,
} from "@/constants/SVG";
import FadeIn from "@/constants/FadeIn";
import { useAuth } from "@/contexts/AuthContext";

const About = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    });
  };

  return (
    <FadeIn className={styles["about"]}>
      <div className={styles["aboutActivity"]}>
        <div className={styles["aboutActivity__title"]}>
          <h6>Recent Activity</h6>
        </div>
        <div className={styles["aboutActivity__item"]}>
          <span>{shieldCheck}</span>
          <h6>Profile Statistics</h6>
          <p>
            {user.totalCheckins} check-ins completed • {user.totalChallenges}{" "}
            challenges • {user.totalDistance?.toFixed(0) || 0} km traveled
          </p>
        </div>
        <div className={styles["aboutActivity__item"]}>
          <span>
            {lightIcon} <small>{user.isVerified ? "" : padlockIcon}</small>
          </span>
          <h6>{user.isVerified ? "Verified User" : "Unverified User"}</h6>
          <p>
            {user.isVerified
              ? "Account verified and trusted"
              : "Complete verification to unlock features"}
          </p>
        </div>
      </div>
      <div className={styles["aboutCol"]}>
        <div className={styles["aboutContent"]}>
          <div className={styles["aboutContent__title"]}>
            <h6>Travel Statistics</h6>
          </div>
          <div className={styles["aboutContent__text"]}>
            <p>
              🏆 Level {user.level} Explorer •{" "}
              {user.subscriptionTier.toUpperCase()} Member
            </p>
          </div>
          <div className={styles["aboutContent__info"]}>
            <p>{user.totalDistance?.toFixed(0) || 0} km</p>
            <p>|</p>
            <p>{user.totalCheckins} check-ins</p>
          </div>
        </div>
        <div className={styles["aboutContent"]}>
          <div className={styles["aboutContent__title"]}>
            <h6>About ME </h6> {infoIcon}
          </div>
          <div className={styles["aboutContent__row"]}>
            <div className={styles["aboutContent__tag"]}>
              Level {user.level}
            </div>
            <div className={styles["aboutContent__tag"]}>
              {user.subscriptionTier === "free"
                ? "Free User"
                : user.subscriptionTier === "tier1"
                ? "Pro User"
                : "Premium User"}
            </div>
            <div className={styles["aboutContent__tag"]}>{user.totalXp} XP</div>
            <div className={styles["aboutContent__tag"]}>
              {user.isPublic ? "Public Profile" : "Private Profile"}
            </div>
          </div>
          <div className={styles["aboutContent__title"]}>
            <h6>Details </h6>
          </div>
          <div className={styles["aboutContent__detail"]}>
            {locationNew}
            <p>{user.location || "No location set"}</p>
          </div>
          <div className={styles["aboutContent__detail"]}>
            {clockIcon}
            <p>Joined {formatDate(user.createdAt)}</p>
          </div>
          <div className={styles["aboutContent__social"]}>
            <a href="#">{linkedin}</a>
            <a href="#">{twitter}</a>
            <a href="#">{dribbble}</a>
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

export default About;
