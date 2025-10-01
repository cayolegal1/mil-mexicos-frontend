import React from "react";
import styles from "../user-profile.module.scss";

import { chevronRight, menuIcon, starIcon, uploadIcon } from "@/constants/SVG";
import avatar from "@/assets/images/app/avatars/5.webp";
import heart from "@/assets/images/app/profile/heart.svg";
import { CustomButton } from "@/components/custom-button/custom-button";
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
                <b>44  </b>
                following
              </p>
              <p>
                <b>2103 </b>
                followers
              </p>
            </div>
          </div>
        </div>
        <div className={styles["profileTop__row"]}>
          <CustomButton
            title={"Get in touch"}
            styleType={"uniq"}
            onClick={() => {}}
          />
          <CustomButton
            title={"Follow"}
            styleType={"uniqDark"}
            onClick={() => {}}
          />
        </div>
      </div>
      <div className={styles["profile__row"]}>
        <div className={styles["profileContent"]}>
          <h3 className="big">Joseph Sims</h3>
          <p>
     Passionate about cenotes, ancient pyramids, and authentic local food. Always planning my next Mexican adventure!
          </p>
        </div>
        <div className={styles["profileInfo"]}>
          <div className={styles["profileScore"]}>
            <h6>Discovery score</h6>
            <div className={styles["profileScore__row"]}>
              <h4>
               542 <span>xp</span>
              </h4>
              <div className={styles["profileScore__icon"]}>
                <img src={heart} alt="heart" />
              </div>
            </div>
          </div>
          <div className={styles["profileInfo__row"]}>
            <div className={styles["profileInfo__col"]}>
              <h4>4,456 km</h4>
              <p>Distance</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4>12</h4>
              <p>Challenges</p>
            </div>
            <div className={styles["profileInfo__col"]}>
              <h4> {starIcon} 156</h4>
              <p>Place Visited</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Head;
