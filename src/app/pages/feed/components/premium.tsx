import React, { useState } from "react";
import styles from "../feed.module.scss";
import Claim from "./claim";
import avatar from "@/assets/images/app/avatars/9.webp";
import image from "@/assets/images/app/challenges/1.webp";

import {
  dotsSm,
  heartIcon,
  locationIcon,
  messageIcon,
  shareIcon2,
  verifiedIcon,
} from "@/constants/SVG";
import { useCheckins } from "../../../../hooks/useCheckins";

const Premium = () => {
  const { checkins, loading, error } = useCheckins();
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [likesCount, setLikesCount] = useState<Record<number, number>>({});

  if (loading) {
    return <div>Loading feed...</div>;
  }

  if (error) {
    return <div>Error loading feed: {error}</div>;
  }

  if (checkins.length === 0) {
    return (
      <div className={styles["premium"]}>
        <div className={styles["premium__title"]}>
          <h6>No check-ins yet</h6>
          <p>Be the first to share your Mexican adventure!</p>
        </div>
        <Claim />
      </div>
    );
  }

  // Get the first check-in for display
  const checkin = checkins[0];

  const handleLike = (checkinId: number) => {
    setLikedPosts((prev) => {
      const newLiked = new Set(prev);
      if (newLiked.has(checkinId)) {
        newLiked.delete(checkinId);
        setLikesCount((prevCount) => ({
          ...prevCount,
          [checkinId]: Math.max(0, (prevCount[checkinId] || 0) - 1),
        }));
      } else {
        newLiked.add(checkinId);
        setLikesCount((prevCount) => ({
          ...prevCount,
          [checkinId]: (prevCount[checkinId] || 0) + 1,
        }));
      }
      return newLiked;
    });
  };

  const handleComment = (checkinId: number) => {
    // TODO: Implement comment functionality
    console.log("Comment on checkin:", checkinId);
  };

  const handleShare = (checkinId: number) => {
    if (navigator.share) {
      navigator.share({
        title: "Check out this Mexican adventure!",
        text: checkin.notes || "Amazing place discovered!",
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleMoreOptions = (checkinId: number) => {
    // TODO: Implement more options (report, save, etc.)
    console.log("More options for checkin:", checkinId);
  };

  const formatDate = (date: string | Date) => {
    const now = new Date();
    const checkinDate = new Date(date);
    const diffInHours = Math.floor(
      (now.getTime() - checkinDate.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className={styles["premium"]}>
      <div className={styles["user"]}>
        <div className={styles["userProfile"]}>
          <div className={styles["userProfile__avatar"]}>
            <img src={checkin.user?.avatar || avatar} alt="avatar" />
          </div>
          <div className={styles["userProfile__name"]}>
            <h6>
              {checkin.user?.name || "Unknown User"}
              {checkin.user?.isVerified && verifiedIcon}
            </h6>
            <p>
              {checkin.challenge?.category || "Adventure"} <span>·</span>{" "}
              {formatDate(checkin.createdAt)}
            </p>
          </div>
        </div>
        <button type="button" onClick={() => handleMoreOptions(checkin.id)}>
          {dotsSm}
        </button>
      </div>
      <div className={styles["premium__title"]}>
        <h6>{checkin.notes || "Amazing place discovered!"}</h6>
      </div>
      {checkin.image && (
        <div className={styles["premiumImage"]}>
          <img src={checkin.image} alt="checkin" />
          {checkin.location && (
            <div className={styles["premium__location"]}>
              {locationIcon}
              {checkin.location.name || "Unknown Location"}
            </div>
          )}
        </div>
      )}
      <div className={styles["user"]}>
        <div className={styles["userProfile"]}>
          <div className={styles["userProfile__avatar"]}>
            <span>{checkin.user?.name?.charAt(0) || "U"}</span>
          </div>
          <div className={styles["userProfile__name"]}>
            <h6>
              {checkin.user?.name || "Unknown User"}{" "}
              <span>{formatDate(checkin.createdAt)}</span>
            </h6>
            <p>
              {checkin.notes || "Check out this amazing place I discovered!"}
            </p>
          </div>
        </div>
      </div>
      <div className={styles["premiumTools"]}>
        <div className={styles["premiumTools__row"]}>
          <button
            type="button"
            onClick={() => handleLike(checkin.id)}
            className={likedPosts.has(checkin.id) ? styles["liked"] : ""}
          >
            {heartIcon} <span>{likesCount[checkin.id] || 0}</span>{" "}
          </button>
          <button type="button" onClick={() => handleComment(checkin.id)}>
            {messageIcon} <span>0</span>{" "}
          </button>
        </div>
        <button
          type="button"
          className={styles["premiumTools__share"]}
          onClick={() => handleShare(checkin.id)}
        >
          {shareIcon2}
        </button>
      </div>
      <Claim />
    </div>
  );
};

export default Premium;
