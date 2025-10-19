import React from "react";
import styles from "../stats.module.scss";
import chart from "@/assets/images/app/stats/chart-3.webp";
import icon1 from "@/assets/images/app/stats/achieve-1.webp";
import icon2 from "@/assets/images/app/stats/achieve-2.webp";
import icon3 from "@/assets/images/app/stats/achieve-3.webp";

import { useAuth } from "../../../../contexts/AuthContext";
import { useCheckins } from "../../../../hooks/useCheckins";
import Leaderboard from "./leaderboard";
import { lightIcon, padlockIcon, shieldCheck } from "@/constants/SVG";
import Chart from "@/components/chart/chat";

const Insights = () => {
  const { user } = useAuth();
  const { checkins } = useCheckins();

  // Calculate total distance from checkins
  const totalDistance = checkins.reduce(
    (sum, checkin) => sum + (checkin.distance || 0),
    0
  );

  // Calculate top states visited from checkins
  const stateVisits = checkins.reduce((acc, checkin) => {
    if (checkin.location?.state) {
      acc[checkin.location.state] = (acc[checkin.location.state] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const topStates = Object.entries(stateVisits)
    .map(([state, visits]) => ({ state, visits }))
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 3);

  // Calculate transport usage from checkins
  const transportUsage = checkins.reduce((acc, checkin) => {
    if (checkin.transportMode) {
      acc[checkin.transportMode] = (acc[checkin.transportMode] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const transportList = Object.entries(transportUsage)
    .map(([transport, count]) => ({
      transport,
      count,
      percentage: Math.round((count / checkins.length) * 100) || 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return (
    <div className={styles["insights"]}>
      <div className={styles["insightsMain"]}>
        <div className={styles["statsItem"]}>
          <div className={styles["statsItem__title"]}>
            <h6>Distance Traveled Over Time</h6>
            <h3>{totalDistance.toLocaleString()} km</h3>
          </div>
          <div className={styles["statsItem__chart"]}>
            <Chart />
          </div>
        </div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Top States Visited</h6>
          </div>
          <div className={styles["content__col"]}>
            {topStates.length > 0 ? (
              topStates.map((item, index) => {
                return (
                  <div className={styles["contentItem"]} key={index}>
                    <div className={styles["contentItem__title"]}>
                      <p>{index + 1}</p>
                      <div className={styles["contentItem__name"]}>
                        <h6>{item.state}</h6>
                        <p>State</p>
                      </div>
                    </div>
                    <div className={styles["contentItem__info"]}>
                      <h6>
                        <b>{item.visits} visits</b>
                      </h6>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className={styles["contentItem"]}>
                <div className={styles["contentItem__title"]}>
                  <p>No visits yet</p>
                  <div className={styles["contentItem__name"]}>
                    <h6>Start exploring!</h6>
                    <p>Complete challenges to see your stats</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>By Transport Usage</h6>
          </div>
          <div className={styles["content__col"]}>
            {transportList.length > 0 ? (
              transportList.map((item, index) => {
                return (
                  <div className={styles["contentItem"]} key={index}>
                    <div className={styles["contentItem__title"]}>
                      <p>{index + 1}</p>
                      <div className={styles["contentItem__name"]}>
                        <h6>{item.transport}</h6>
                        <p>Transport mode</p>
                      </div>
                    </div>
                    <div className={styles["contentItem__info"]}>
                      <h6>
                        <b>{item.count} trips</b>
                        {item.percentage}%
                      </h6>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className={styles["contentItem"]}>
                <div className={styles["contentItem__title"]}>
                  <p>No transport data</p>
                  <div className={styles["contentItem__name"]}>
                    <h6>Start checking in!</h6>
                    <p>Complete challenges to see transport stats</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={styles["insightsSidebar"]}>
        <div className={styles["insightsSidebar__title"]}>
          <h6>Leaderboard</h6>
        </div>
        <Leaderboard />
        <div className={styles["insightsSidebar__content"]}>
          <div className={styles["insightsSidebar__title"]}>
            <h6>Quick Stats</h6>
          </div>
          <div className={styles["insightsSidebar__col"]}>
            <div className={styles["insightsSidebarItem"]}>
              <div className={styles["insightsSidebarItem__icon"]}>
                <img src={icon1} alt="icon" />
              </div>
              <div className={styles["insightsSidebarItem__content"]}>
                <h6>Total Check-ins</h6>
                <p>{checkins.length}</p>
              </div>
            </div>
            <div className={styles["insightsSidebarItem"]}>
              <div className={styles["insightsSidebarItem__icon"]}>
                <img src={icon2} alt="icon" />
              </div>
              <div className={styles["insightsSidebarItem__content"]}>
                <h6>Total XP</h6>
                <p>{user?.totalXp || 0}</p>
              </div>
            </div>
            <div className={styles["insightsSidebarItem"]}>
              <div className={styles["insightsSidebarItem__icon"]}>
                <img src={icon3} alt="icon" />
              </div>
              <div className={styles["insightsSidebarItem__content"]}>
                <h6>Current Level</h6>
                <p>{user?.level || 1}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
