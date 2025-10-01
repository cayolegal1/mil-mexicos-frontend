import React from "react";
import styles from "../analytics.module.scss";
import { graphIcon } from "@/constants/SVG";
import classNames from "classnames";
import { analyticsInfoList } from "@/constants/modul";
const InfoItem = ({ itemData }) => {
  return (
    <div className={classNames(styles["infoItem"], styles[itemData.status])}>
      <div className={styles["infoItem__top"]}>
        <div className={styles["infoItem__icon"]}>{itemData.icon}</div>
        <div className={styles["infoItem__text"]}>
          <p>{itemData.title}</p>
          <h4>{itemData.number}</h4>
        </div>
        {itemData.graph && <span>{graphIcon}</span>}
      </div>
      <div className={styles["infoItem__foot"]}>
        <p>{itemData.info}</p>
      </div>
    </div>
  );
};
const Info = () => {
  return (
    <div className={styles["info"]}>
      {analyticsInfoList.map((item, index) => {
        return <InfoItem itemData={item} key={index} />;
      })}
    </div>
  );
};

export default Info;
