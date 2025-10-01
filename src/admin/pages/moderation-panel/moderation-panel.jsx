import React from "react";
import styles from "./moderation-panel.module.scss";
import Info from "./components/info";
import Report from "./components/report";

const ModerationPanel = () => {
  return (
    <div className={styles["dash"]}>
      <Info />
      <Report />
    </div>
  );
};

export default ModerationPanel;
