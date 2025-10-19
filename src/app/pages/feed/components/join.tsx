import React from "react";
import styles from "../feed.module.scss";
import { checkThin, graphIcon, hashIcon } from "@/constants/SVG";
import { useChallenges } from "../../../../hooks/useChallenges";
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
  const { challenges } = useChallenges();

  // Get top 3 most popular challenges
  const popularChallenges = challenges
    .sort((a, b) => b.participantsCount - a.participantsCount)
    .slice(0, 3)
    .map((challenge) => ({
      title: challenge.title,
      info: `${challenge.participantsCount} participants`,
      text: challenge.description,
    }));

  return (
    <div className={styles["feedJoin"]}>
      <div className={styles["feedJoin__content"]}>
        <h5>Join the new Milmexico</h5>
        <ul>
          <li>
            {checkThin}
            <p>Create engaging content to connect with other travelers.</p>
          </li>
          <li>
            {checkThin}
            <p>Establish your thought senses aligned to your journey.</p>
          </li>
          <li>
            {checkThin}
            <p>Get discovered and hired for new travel challenges.</p>
          </li>
        </ul>
      </div>
      <div className={styles["feedJoin__title"]}>
        <h6>Popular Challenges</h6>
        {graphIcon}
      </div>
      <div className={styles["feedJoin__col"]}>
        {popularChallenges.length > 0 ? (
          popularChallenges.map((item, index) => {
            return <FeedPop itemData={item} key={index} />;
          })
        ) : (
          <div className={styles["feedPop"]}>
            <div className={styles["feedPop__top"]}>
              <h6>No challenges available</h6>
            </div>
            <div className={styles["feedPop__text"]}>
              <p>Check back later for new challenges!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Join;
