import React from "react";
import styles from "./challenge-management.module.scss";
import Info from "./components/info";
import Table from "./components/table";

const ChallengeManagement = () => {
  return (
    <div className={styles["dash"]}>
      <Info />
      <Table />
    </div>
  );
};

export default ChallengeManagement;
