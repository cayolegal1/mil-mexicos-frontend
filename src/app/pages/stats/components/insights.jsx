import React from "react";
import styles from "../stats.module.scss";
import chart from "@/assets/images/app/stats/chart-3.webp";
import icon1 from "@/assets/images/app/stats/achieve-1.webp";
import icon2 from "@/assets/images/app/stats/achieve-2.webp";
import icon3 from "@/assets/images/app/stats/achieve-3.webp";

import { topVisitsList, transportUsageList } from "@/constants/modul";
import Leaderboard from "./leaderboard";
import { lightIcon, padlockIcon, shieldCheck } from "@/constants/SVG";
import Chart from "@/components/chart/chat";

const Insights = () => {
  return (
    <div className={styles["insights"]}>
      <div className={styles["insightsMain"]}>
        <div className={styles["statsItem"]}>
          <div className={styles["statsItem__title"]}>
            <h6>Distance Traveled Over Time</h6>
            <h3>2,456 km</h3>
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
            {topVisitsList.map((item, index) => {
              return (
                <div className={styles["contentItem"]} item={item} key={index}>
                  <div className={styles["contentItem__title"]}>
                    <p>{item.id}</p>
                    <div className={styles["contentItem__name"]}>
                      <h6>{item.name}</h6>
                      <p>{item.cities}</p>
                    </div>
                  </div>
                  <div className={styles["contentItem__info"]}>
                    <h6>
                      <b>{item.visits} visits</b>
                      {item.distance} km
                    </h6>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>By Transport Usage</h6>
          </div>
          <div className={styles["content__col"]}>
            {transportUsageList.map((item, index) => {
              return (
                <div className={styles["contentItem"]} item={item} key={index}>
                  <div className={styles["contentItem__title"]}>
                    <p>{item.id}</p>
                    <div className={styles["contentItem__name"]}>
                      <h6>{item.name}</h6>
                      <p>{item.distance}</p>
                    </div>
                  </div>
                  <div className={styles["contentItem__info"]}>
                    <h6>
                      {item.trips} trips ({item.percentage}%)
                    </h6>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Leaderboard />
      <div className={styles["insightsItem"]}>
        <div className={styles["insightsItem__title"]}>
          <h6>Mexico Coverage</h6>
        </div>
        <div className={styles["insightsItem__row"]}>
          <span>1</span>
          <p>
            <b>8 </b>
            States Visited
          </p>
        </div>
        <div className={styles["insightsItem__row"]}>
          <span>2</span>
          <p>
            <b>47 </b>
            Cities Explored
          </p>
        </div>
        <div className={styles["insightsItem__row"]}>
          <span>3</span>
          <p>
            <b>25% </b>
            Mexico Covered
          </p>
        </div>
      </div>
      <div className={styles["insightsItem"]}>
        <div className={styles["insightsItem__title"]}>
          <h6>Achievement</h6>
        </div>
        <div className={styles["insightsItem__achieve"]}>
          <span>1</span>
          <div className={styles["insightsItem__name"]}>
            <h6>Cenote Explorer</h6>
            <p>Earned Aug 15</p>
          </div>
          <div className={styles["insightsItem__icon"]}>
            <img src={icon1} alt="icon" />
          </div>
        </div>
        <div className={styles["insightsItem__achieve"]}>
          <span>2</span>
          <div className={styles["insightsItem__name"]}>
            <h6>Culture Seeker</h6>
            <p>Earned Sep 22</p>
          </div>
          <div className={styles["insightsItem__icon"]}>
            <img src={icon2} alt="icon" />
          </div>
        </div>
        <div className={styles["insightsItem__achieve"]}>
          <span>3</span>
          <div className={styles["insightsItem__name"]}>
            <h6>Mountain Climber</h6>
            <p>0/5 peaks</p>
          </div>
          <div className={styles["insightsItem__icon"]}>
            <img src={icon3} alt="icon" />
          </div>
        </div>
      </div>
      <div className={styles["insightsItem"]}>
        <div className={styles["insightsItem__title"]}>
          <h6>Recent Activity</h6>
        </div>
        <div className={styles["insightsItem__activity"]}>
          <span>{shieldCheck}</span>
          <h6>Completed check-in at Cenote Calavera</h6>
          <p>
            Skull-shaped cenote with thrilling cliff jumping • Tulum, Quintana
            Roo
          </p>
        </div>
        <div className={styles["insightsItem__activity"]}>
          <span>
            {lightIcon} <small>{padlockIcon}</small>
          </span>
          <h6>Quick Traveler</h6>
          <p>Reply to checkin within 24 hours</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;
