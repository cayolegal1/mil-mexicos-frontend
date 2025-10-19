import React from "react";
import styles from "../dashboard.module.scss";
import { globeIcon } from "@/constants/SVG";
import { statsList } from "@/constants/modul";
import { useAdmin } from "../../../../hooks/useAdmin";
const StatsItem = ({ itemData }) => {
  return (
    <div className={styles["statsItem"]}>
      <h6>{itemData.title}</h6>
      <h6>{itemData.text}</h6>
    </div>
  );
};
const Stats = () => {
  const { usageAnalytics, engagementAnalytics, loading } = useAdmin();

  if (loading) {
    return (
      <div className={styles["content"]}>
        <div className={styles["content__title"]}>
          {globeIcon}
          <h6>Quick Stats</h6>
        </div>
        <div className={styles["content__col"]}>
          <div>Loading stats...</div>
        </div>
      </div>
    );
  }

  const realStats = [
    {
      title: "Total Users",
      text: usageAnalytics?.totalUsers || "0",
    },
    {
      title: "Active Users",
      text: usageAnalytics?.activeUsers || "0",
    },
    {
      title: "Total Check-ins",
      text: usageAnalytics?.totalCheckins || "0",
    },
    {
      title: "Challenges Completed",
      text: usageAnalytics?.completedChallenges || "0",
    },
    {
      title: "Total XP Earned",
      text: usageAnalytics?.totalXpEarned || "0",
    },
    {
      title: "Avg Session Time",
      text: engagementAnalytics?.avgSessionTime || "0m",
    },
  ];

  return (
    <div className={styles["content"]}>
      <div className={styles["content__title"]}>
        {globeIcon}
        <h6>Quick Stats</h6>
      </div>
      <div className={styles["content__col"]}>
        {realStats.map((item, index) => {
          return <StatsItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};

export default Stats;
