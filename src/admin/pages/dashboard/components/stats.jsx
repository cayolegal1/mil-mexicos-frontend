import React from "react";
import styles from "../dashboard.module.scss";
import { globeIcon } from "@/constants/SVG";
import { statsList } from "@/constants/modul";
const StatsItem = ({ itemData }) => {
  return (
    <div className={styles["statsItem"]}>
      <h6>{itemData.title}</h6>
      <h6>{itemData.text}</h6>
    </div>
  );
};
const Stats = () => {
  return (
    <div className={styles["content"]}>
      <div className={styles["content__title"]}>
        {globeIcon}
        <h6>Quick Stats</h6>
      </div>
      <div className={styles["content__col"]}>
        {statsList.map((item, index) => {
          return <StatsItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Stats;
