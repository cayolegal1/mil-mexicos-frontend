import React from "react";
import styles from "../user-profile.module.scss";

import { checkGreen, locked, unlocked } from "@/constants/SVG";
import { achievementsList } from "@/constants/modul";
import classNames from "classnames";
import FadeIn from "@/constants/FadeIn";
const AchieveItem = ({ itemData }) => {
  return (
    <div className={classNames(styles["achieveItem"], styles[itemData.status])}>
      <div className={styles["achieveItem__inner"]}>
        <div className={styles["achieveItem__image"]}>
          <img src={itemData.image} alt="image" />
          {itemData.status === "completed" && checkGreen}
          {itemData.status === "locked" && locked}
          {itemData.status === "unlocked" && unlocked}
        </div>
        {itemData.progress && (
          <div className={styles["achieveItem__progress"]}>
            <span style={{ width: `${itemData.progress}%` }}></span>
          </div>
        )}
        <div className={styles["achieveItem__content"]}>
          <h4>{itemData.title}</h4>
          <p>{itemData.text}</p>
        </div>
        <div className={styles["achieveItem__foot"]}>
          <h4>
            {itemData.xp} <span>xp</span>{" "}
          </h4>
          <p>Earned {itemData.date}</p>
        </div>
      </div>
    </div>
  );
};
const Achievements = () => {
  return (
    <FadeIn className={styles["achieve__wrapper"]}>
      <div className={styles["achieve"]}>
        <div className={styles["achieve__title"]}>
          <h4>Your Achievements</h4>
        </div>
        <div className={styles["achieve__content"]}>
          <div className={styles["achieve__row"]}>
            {achievementsList.map((item, index) => {
              return <AchieveItem itemData={item} key={index} />;
            })}
          </div>
          <div className={styles["achieve__foot"]}>
            <button type="button">Load More</button>
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

export default Achievements;
