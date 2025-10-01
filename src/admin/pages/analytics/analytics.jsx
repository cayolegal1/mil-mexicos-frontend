import React from "react";
import styles from "./analytics.module.scss";
import Info from "./components/info";
import chart1 from "@/assets/images/admin/chart.webp";
import chart2 from "@/assets/images/admin/chart-2.webp";
import classNames from "classnames";

const Analytics = () => {
  return (
    <div className={styles["dash"]}>
      <Info />
      <div className={styles["dash__row"]}>
        <div className={classNames(styles["content"], styles["big"])}>
          <div className={styles["content__title"]}>
            <h6>User Growth Over Time</h6>
          </div>
          <div className={styles["content__chart"]}>
            <img src={chart1} alt="chart" />
          </div>
        </div>
        <div className={classNames(styles["content"], styles["sm"])}>
          <div className={styles["content__title"]}>
            <h6>Top Challenges</h6>
          </div>
          <div className={styles["content__col"]}>
            <div className={styles["contentItem"]}>
              <h6>Pyramid Explorer</h6>
              <h6>1,247</h6>
            </div>
            <div className={styles["contentItem"]}>
              <h6>Cenote Diver</h6>
              <h6>856</h6>
            </div>
            <div className={styles["contentItem"]}>
              <h6>Colonial Towns</h6>
              <h6>634</h6>
            </div>
          </div>
        </div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Revenue Analytics</h6>
          </div>
          <div className={styles["content__chart"]}>
            <img src={chart2} alt="chart" />
          </div>
        </div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Geographic Distribution</h6>
          </div>
          <div className={styles["content__chart"]}>
            <img src={chart2} alt="chart" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
