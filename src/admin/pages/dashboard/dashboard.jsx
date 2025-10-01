import React from "react";
import styles from "./dashboard.module.scss";
import Info from "./components/info";
import Activity from "./components/activity";
import Stats from "./components/stats";

const Dashboard = () => {
  return (
    <div className={styles["dash"]}>
      <Info />
      <div className={styles["dash__row"]}>
        <Activity />
        <Stats />
      </div>
    </div>
  );
};

export default Dashboard;
