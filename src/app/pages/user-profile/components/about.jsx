import React from "react";
import styles from "../user-profile.module.scss";
import {
  clockIcon,
  dribbble,
  infoIcon,
  lightIcon,
  linkedin,
  locationNew,
  padlockIcon,
  shieldCheck,
  twitter,
} from "@/constants/SVG";
import FadeIn from "@/constants/FadeIn";

const About = () => {
  return (
    <FadeIn className={styles["about"]}>
      <div className={styles["aboutActivity"]}>
        <div className={styles["aboutActivity__title"]}>
          <h6>Recent Activity</h6>
        </div>
        <div className={styles["aboutActivity__item"]}>
          <span>{shieldCheck}</span>
          <h6>Completed check-in at Cenote Calavera</h6>
          <p>
            Skull-shaped cenote with thrilling cliff jumping • Tulum, Quintana
            Roo
          </p>
        </div>
        <div className={styles["aboutActivity__item"]}>
          <span>
            {lightIcon} <small>{padlockIcon}</small>
          </span>
          <h6>Quick Traveler</h6>
          <p>Reply to checkin within 24 hours</p>
        </div>
      </div>
      <div className={styles["aboutCol"]}>
        <div className={styles["aboutContent"]}>
          <div className={styles["aboutContent__title"]}>
            <h6>My Vehicles</h6>
          </div>
          <div className={styles["aboutContent__text"]}>
            <p>🚗 Honda CR-V 2019 • Silver • SUV</p>
          </div>
          <div className={styles["aboutContent__info"]}>
            <p>2,156 km</p>
            <p>|</p>
            <p>42 trips</p>
          </div>
        </div>
        <div className={styles["aboutContent"]}>
          <div className={styles["aboutContent__title"]}>
            <h6>About ME </h6> {infoIcon}
          </div>
          <div className={styles["aboutContent__row"]}>
            <div className={styles["aboutContent__tag"]}>Cenote Expert</div>
            <div className={styles["aboutContent__tag"]}>Maya Explorer</div>
            <div className={styles["aboutContent__tag"]}>Foodie</div>
            <div className={styles["aboutContent__tag"]}>Photographer</div>
          </div>
          <div className={styles["aboutContent__title"]}>
            <h6>Details </h6>
          </div>
          <div className={styles["aboutContent__detail"]}>
            {locationNew}
            <p>Indonesia</p>
          </div>
          <div className={styles["aboutContent__detail"]}>
            {clockIcon}
            <p>January 2024</p>
          </div>
          <div className={styles["aboutContent__social"]}>
            <a href="#">{linkedin}</a>
            <a href="#">{twitter}</a>
            <a href="#">{dribbble}</a>
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

export default About;
