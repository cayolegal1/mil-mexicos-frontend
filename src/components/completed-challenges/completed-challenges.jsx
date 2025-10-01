import React from "react";
import styles from "./completed-challenges.module.scss";
import { CustomButton } from "../custom-button/custom-button";
import { planeIcon, plusIcon } from "@/constants/SVG";
import chart from "@/assets/images/app/stats/chart.webp";
import chart2 from "@/assets/images/app/stats/chart-2.webp";

const CompletedChallenges = () => {
  return (
    <div className={styles["comp"]}>
      <div className={styles["compMain"]}>
        <div className={styles["compMain__top"]}>
          <div className={styles["compMain__title"]}>
            <h6>Completed Challenges</h6>
            <h3>
              1<span>+1 this month</span>
            </h3>
          </div>
          <div className={styles["compMain__buttons"]}>
            <CustomButton
              title="Distance"
              styleType="uniq"
              icon={plusIcon}
              iconPos={"left"}
              onClick={() => {}}
            />
            <CustomButton
              title="Invite Traveler"
              styleType="uniq"
              icon={planeIcon}
              iconPos={"left"}
              onClick={() => {}}
            />
          </div>
        </div>
        <div className={styles["compMain__chart"]}>
          <img src={chart} alt="chart" />
        </div>
      </div>
      <div className={styles["compCol"]}>
        <div className={styles["compItem"]}>
          <div className={styles["compItem__title"]}>
            <h6>Places Visited</h6>
            <h3>47</h3>
          </div>
          <div className={styles["compItem__chart"]}>
            <img src={chart2} alt="chart" />
          </div>
        </div>
        <div className={styles["compItem"]}>
          <div className={styles["compItem__title"]}>
            <h6>Total XP</h6>
            <h3>2,847</h3>
          </div>
          <div className={styles["compItem__chart"]}>
            <img src={chart2} alt="chart" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletedChallenges;
