import React from "react";
import styles from "../profile.module.scss";
import { chevronRight, menuIcon, starIcon, uploadIcon } from "@/constants/SVG";
import avatar from "@/assets/images/app/avatars/1.webp";
import heart from "@/assets/images/app/profile/heart.svg";
const Head = () => {
  return (
    <>
      <div className={styles["profileTop"]}>
        <div className={styles["user"]}>
          <div className={styles["user__avatar"]}>
            <img src={avatar} alt="avatar" />
            <span></span>
          </div>
          <div className={styles["user__name"]}>
            <div className={styles["user__tag"]}>
              Active Traveling {chevronRight}
            </div>
            <div className={styles["user__info"]}>
              <p>
                <b>1 </b>
                following
              </p>
              <p>
                <b>0 </b>
                followers
              </p>
            </div>
          </div>
        </div>
        <div className={styles["profileTop__buttons"]}>
          <label className={styles["check"]}>
            <p>Public Profile</p>
            <div className={styles["check__box"]}>
              <input type="checkbox" />
              <span></span>
            </div>
          </label>
          <button type="button">{menuIcon}</button>
          <button type="button">{uploadIcon}</button>
        </div>
      </div>
      <div className={styles["profile__row"]}>
        <div className={styles["profileContent"]}>
          <h3 className="big">Sophia Williams</h3>
          <p>
            Adventure seeker exploring Mexico's hidden gems 🇲🇽 Passionate about
            cenotes, ancient pyramids, and authentic local food. Always planning
            my next Mexican adventure!
          </p>
        </div>
        <div className={styles["profileInfo"]}>
          <div className={styles["profileScore"]}>
            <h6>Discovery score</h6>
            <div className={styles["profileScore__row"]}>
              <h4>
                54 <span>xp</span>
              </h4>
              <div className={styles["profileScore__icon"]}>
                <img src={heart} alt="heart" />
              </div>
            </div>
          </div>
          <div className={styles["profileInfo__row"]}>
            <div className={styles["profileInfo__col"]}>
              <h4>2,456 km</h4>
              <p>Distance</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4>7</h4>
              <p>Challenges</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4> {starIcon} 23</h4>
              <p>Place Visited</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Head;
