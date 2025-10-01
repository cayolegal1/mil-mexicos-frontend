import React from "react";
import styles from "./explore-challenges.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { exploreChallengesList } from "@/constants/modul";
const ExploreItem = ({ itemData }) => {
  return (
    <div className={styles["exploreItem"]}>
      <div className={styles["exploreItem__image"]}>
        <img src={itemData.image} alt="image" />
      </div>
      <div className={styles["exploreItem__content"]}>
        <h6>{itemData.title}</h6>
      </div>
    </div>
  );
};
const ExploreChallenges = () => {
  return (
    <div className={styles["explore"]}>
      <div className={styles["exploreHead"]}>
        <div className={styles["exploreHead__title"]}>
          <h4>Explore Challenges</h4>
          <p>24 Challenge Available</p>
        </div>
        <div className={styles["exploreHead__buttons"]}>
          <CustomButton title="Check In" styleType="uniq" onClick={() => {}} />
          <CustomButton
            title="View Map"
            styleType="uniqDark"
            onClick={() => {}}
          />
        </div>
      </div>
      <div className={styles["explore__row"]}>
        {exploreChallengesList.map((item, index) => {
          return <ExploreItem itemData={item} key={index} />;
        })}
      </div>
      <div className={styles["explore__foot"]}>
        <CustomButton
          title="Load More"
          styleType="uniqDark"
          onClick={() => {}}
        />
      </div>
    </div>
  );
};

export default ExploreChallenges;
