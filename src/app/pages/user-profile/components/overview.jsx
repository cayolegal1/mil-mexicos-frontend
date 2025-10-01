import React from "react";
import styles from "../user-profile.module.scss";
import {  checkThin, chevronRight, starIcon } from "@/constants/SVG";
import FadeIn from "@/constants/FadeIn";

const Overview = () => {
  return (
    <FadeIn>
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
              <h4>#15</h4>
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
              <h4>100%</h4>
            </div>
          </div>
        </div>
        <div className={styles["infoPro"]}>
          <h5>
            Go <span>Pro</span> to unlock 4 more foundational scores
          </h5>
          <button type="button">
            <span>Become a Pro member</span>
          </button>
        </div>
      </div>
    </FadeIn>
  );
};

export default Overview;
