import React from "react";
import styles from "../stats.module.scss";
import { checkIcon, checkThin, chevronRight } from "@/constants/SVG";
import { leaderboardList } from "@/constants/modul";
const LeaderboardItem = ({ itemData }) => {
  return (
    <div className={styles["leadItem"]}>
      <div className={styles["leadItem__rate"]}>
        <span>{itemData.id}</span>
      </div>
      <div className={styles["leadItem__avatar"]}>
        <img src={itemData.avatar} alt="avatar" />
      </div>
      <div className={styles["leadItem__name"]}>
        <h6>
          {itemData.name} <b>{itemData.xp} XP</b>
        </h6>
        <p>{itemData.text}</p>
      </div>
    </div>
  );
};
const Leaderboard = () => {
  return (
    <div className={styles["lead"]}>
      <div className={styles["lead__title"]}>
        <h6>Leaderboard</h6>
      </div>
      <div className={styles["lead__col"]}>
        {leaderboardList.map((item, index) => {
          return <LeaderboardItem itemData={item} key={index} />;
        })}
      </div>
      <div className={styles["leadFoot"]}>
        <div className={styles["infoItem"]}>
          <div className={styles["infoItem__top"]}>
            <h6>Your Leaderboard</h6>
            <div className={styles["infoItem__tag"]}>Global Ranking</div>
            <span>{chevronRight}</span>
          </div>
          <div className={styles["infoItem__main"]}>
            <span>{checkThin}</span>
            <h4>#15</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
