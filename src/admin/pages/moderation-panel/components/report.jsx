import React from "react";
import styles from "../moderation-panel.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { reportList } from "@/constants/modul";

const ReportItem = ({ itemData }) => {
  return (
    <div className={styles["reportItem"]}>
      <div className={styles["reportItem__main"]}>
        <div className={styles["reportItem__icon"]}>📸</div>
        <div className={styles["reportItem__name"]}>
          <h6>{itemData.title}</h6>
          <p>
            User: {itemData.user} • {itemData.report}
          </p>
          <p className={styles["sm"]}>{itemData.date}</p>
        </div>
      </div>
      <div className={styles["reportItem__buttons"]}>
        <CustomButton title={"Review"} styleType={"light"} onClick={() => {}} />
        <CustomButton
          title={"Approve"}
          styleType={"secondary"}
          onClick={() => {}}
        />
        <CustomButton
          title={"Reject"}
          styleType={"delete"}
          onClick={() => {}}
        />
      </div>
    </div>
  );
};
const Report = () => {
  return (
    <div className={styles["report"]}>
      <div className={styles["report__title"]}>
        <h6>Reported Content</h6>
      </div>
      <div className={styles["report__col"]}>
        {reportList.map((item, index) => {
          return <ReportItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Report;
