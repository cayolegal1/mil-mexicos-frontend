import React from "react";
import styles from "../feed.module.scss";
import avatar from "@/assets/images/app/avatars/1.webp";
import heart from "@/assets/images/app/profile/heart.svg";

import {
  bookmarkIcon,
  chatIcon,
  houseIcon,
  notifIcon,
  profileIcon,
} from "@/constants/SVG";
import { NavLink } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
const FeedCol = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return <div>Loading...</div>;
  }

  const handleChat = () => {
    // Navigate to notifications or chat page
    navigate("/app/notification");
  };

  return (
    <div className={styles["feedCol"]}>
      <div className={styles["profile"]}>
        <div className={styles["profileUser"]}>
          <div className={styles["profileUser__avatar"]}>
            <img src={user.avatar || avatar} alt="avatar" />
          </div>
          <div className={styles["profileUser__content"]}>
            <h6>Discovery score</h6>
            <div className={styles["profileUser__info"]}>
              <h3>
                {user.totalXp} <span>pts</span>
              </h3>
              <div className={styles["profileUser__heart"]}>
                <img src={heart} alt="heart" />
              </div>
              <button type="button" onClick={handleChat}>
                {chatIcon}
              </button>
            </div>
          </div>
        </div>
        <div className={styles["profile__title"]}>
          <h6>¡Bienvenido de vuelta, {user.name}! 🇲🇽</h6>
          <p>Ready to continue your Mexican adventure?</p>
        </div>
        <div className={styles["profile__row"]}>
          <div className={styles["profile__col"]}>
            <h4>{user.totalDistance?.toFixed(0) || 0} km</h4>
            <p>Travelled Distance</p>
          </div>
          <div className={styles["profile__col"]}>
            <h4>{user.totalChallenges || 0}</h4>
            <p>Challenges Completed</p>
          </div>
        </div>
      </div>
      <div className={styles["feedCol__links"]}>
        <NavLink to="/app/dashboard">
          {houseIcon}
          Home
        </NavLink>
        <NavLink to="/app/challenges">
          {profileIcon}
          Your Challenge
        </NavLink>
        <NavLink to="/app/feed">
          {notifIcon}
          Feed notifications
        </NavLink>
        <NavLink to="/app/feed">
          {bookmarkIcon}
          Bookmarks
        </NavLink>
      </div>
    </div>
  );
};

export default FeedCol;
