import React from "react";
import styles from "./completed-challenges.module.scss";
import { CustomButton } from "../custom-button/custom-button";
import { planeIcon, plusIcon } from "@/constants/SVG";
import Chart from "../chart/chat";
import SimpleChart from "../simple-chart/simple-chart";
import { useAuth } from "../../contexts/AuthContext";
import { useCheckins } from "../../hooks/useCheckins";

const CompletedChallenges = () => {
  const { user } = useAuth();
  const { checkins } = useCheckins();

  const completedChallenges = checkins.length;
  const thisMonth = new Date().getMonth();
  const thisYear = new Date().getFullYear();
  const thisMonthCheckins = checkins.filter(checkin => {
    const checkinDate = new Date(checkin.createdAt);
    return checkinDate.getMonth() === thisMonth && checkinDate.getFullYear() === thisYear;
  }).length;

  return (
    <div className={styles["comp"]}>
      <div className={styles["compMain"]}>
        <div className={styles["compMain__top"]}>
          <div className={styles["compMain__title"]}>
            <h6>Completed Challenges</h6>
            <h3>
              {completedChallenges}<span>+{thisMonthCheckins} this month</span>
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
          <Chart />
        </div>
      </div>
      <div className={styles["compCol"]}>
        <div className={styles["compItem"]}>
          <div className={styles["compItem__title"]}>
            <h6>Places Visited</h6>
            <h3>{completedChallenges}</h3>
          </div>
          <div className={styles["compItem__chart"]}>
            <SimpleChart />
          </div>
        </div>
        <div className={styles["compItem"]}>
          <div className={styles["compItem__title"]}>
            <h6>Total XP</h6>
            <h3>{user?.totalXp || 0}</h3>
          </div>
          <div className={styles["compItem__chart"]}>
            <SimpleChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletedChallenges;
