import React from "react";
import styles from "./stats.module.scss";
import CompletedChallenges from "@/components/completed-challenges/completed-challenges";
import Insights from "./components/insights";

const Stats = () => {
  return (
    <div className={styles["stats"]}>
      <div className={styles["stats__title"]}>
        <h4>Stats</h4>
      </div>
      <CompletedChallenges />
      <div className={styles["stats__title"]}>
        <h4>Inisight Views</h4>
      </div>
      <Insights />
    </div>
  );
};

export default Stats;
