import React from "react";
import styles from "../feed.module.scss";
import { checkThin, graphIcon, hashIcon } from "@/constants/SVG";
import { feedPopList } from "@/constants/modul";
const FeedPop = ({ itemData }) => {
  return (
    <div className={styles["feedPop"]}>
      <div className={styles["feedPop__top"]}>
        <h6>
          {hashIcon}
          {itemData.title}
        </h6>
        <p> {itemData.info}</p>
      </div>
      <div className={styles["feedPop__text"]}>
        <p> {itemData.text}</p>
      </div>
    </div>
  );
};
const Join = () => {
  return (
    <div className={styles["feedJoin"]}>
      <div className={styles["feedJoin__content"]}>
        <h5>Join the new Milmexico</h5>
        <ul>
          <li>
            {checkThin}
            <p>Create engaging content to connect with other travler.</p>
          </li>
          <li>
            {checkThin}
            <p>Establish your thought senses aligned to your journe.</p>
          </li>
          <li>
            {checkThin}
            <p>Get discovered and hired for new travel chalenge.</p>
          </li>
        </ul>
      </div>
      <div className={styles["feedJoin__title"]}>
        <h6>Popular Challenges</h6>
        {graphIcon}
      </div>
      <div className={styles["feedJoin__col"]}>
        {feedPopList.map((item, index) => {
          return <FeedPop itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Join;
