import React from "react";
import styles from "../dashboard.module.scss";
import { warnIcon } from "@/constants/SVG";
import { activityList } from "@/constants/modul";
const ActivityItem = ({ itemData }) => {
  return (
    <div className={styles["activityItem"]}>
      <div className={styles["activityItem__main"]}>
        <div className={styles["activityItem__icon"]}>{itemData.icon}</div>
        <div className={styles["activityItem__text"]}>
          <h6>{itemData.title}</h6>
          <p>{itemData.name}</p>
        </div>
      </div>
      <div className={styles["activityItem__info"]}>
        <p>{itemData.time}</p>
        <span className={styles[itemData.status]}>{itemData.status}</span>
      </div>
    </div>
  );
};
const Activity = () => {
  return (
    <div className={styles["content"]}>
      <div className={styles["content__title"]}>
        {warnIcon}
        <h6>Recent Activity</h6>
      </div>
      <div className={styles["content__col"]}>
        {activityList.map((item, index) => {
          return <ActivityItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Activity;
