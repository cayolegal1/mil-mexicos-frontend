import React from "react";
import styles from "../location-management.module.scss";
import classNames from "classnames";
import { locInfoList } from "@/constants/modul";
const InfoItem = ({ itemData }) => {
  return (
    <div className={classNames(styles["infoItem"], styles[itemData.status])}>
      <div className={styles["infoItem__top"]}>
        <div className={styles["infoItem__icon"]}>{itemData.icon}</div>
        <div className={styles["infoItem__text"]}>
          <p>{itemData.title}</p>
          <h4>{itemData.number}</h4>
        </div>
      </div>
    </div>
  );
};
const Info = () => {
  return (
    <div className={styles["info"]}>
      {locInfoList.map((item, index) => {
        return <InfoItem itemData={item} key={index} />;
      })}
    </div>
  );
};

export default Info;
