import React from "react";
import styles from "../landing.module.scss";
import { workList } from "@/constants/modul";

const Work = () => {
  return (
    <section className={styles["work"]}>
      <div className="auto__container">
        <div className={styles["work__inner"]}>
          <div className={styles["work__inner-title"]}>
            <h2>How it Works</h2>
            <p className="big">Three simple steps to start your Mexican adventure</p>
          </div>
          <div className={styles["work__inner-row"]}>
            {workList.map((item, index) => {
              return <WorkItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const WorkItem = ({ itemData }) => {
  return (
    <div className={styles["workItem"]}>
      <div className={styles["workItem__inner"]}>
        <div className={styles["workItem__icon"]}>{itemData.icon}</div>
        <div className={styles["workItem__title"]}>
          <h3>{itemData.title}</h3>
        </div>
        <p>{itemData.text}</p>
      </div>
    </div>
  );
};
export default Work;
