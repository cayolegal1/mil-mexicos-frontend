import React from "react";
import styles from "../feed.module.scss";
import Claim from "./claim";
import avatar from "@/assets/images/app/avatars/9.webp";
import image from "@/assets/images/app/challenges/1.webp";

import {
  dotsSm,
  heartIcon,
  locationIcon,
  messageIcon,
  shareIcon2,
  verifiedIcon,
} from "@/constants/SVG";

const Premium = () => {
  return (
    <div className={styles["premium"]}>
      <div className={styles["user"]}>
        <div className={styles["userProfile"]}>
          <div className={styles["userProfile__avatar"]}>
            <img src={avatar} alt="avatar" />
          </div>
          <div className={styles["userProfile__name"]}>
            <h6>Maria Rodriguez {verifiedIcon}</h6>
            <p>
              Ancient Wonders <span>·</span> 1 day ago
            </p>
          </div>
        </div>
        <button type="button">{dotsSm}</button>
      </div>
      <div className={styles["premium__title"]}>
        <h6>Crystal clear waters in this hidden cenote! Perfect for diving.</h6>
      </div>
      <div className={styles["premiumImage"]}>
        <img src={image} alt="image" />
        <div className={styles["premium__location"]}>
          {locationIcon}
          Cenote Dos Ojos
        </div>
      </div>
      <div className={styles["user"]}>
        <div className={styles["userProfile"]}>
          <div className={styles["userProfile__avatar"]}>
            <span>E</span>
          </div>
          <div className={styles["userProfile__name"]}>
            <h6>
              Ellen S. <span>1d</span>
            </h6>
            <p>
              Is there any requirement for people privileged to receive
              subsidized housing to move towards self sustainability or is this
              a life long benefit
            </p>
          </div>
        </div>
      </div>
      <div className={styles["premiumTools"]}>
        <div className={styles["premiumTools__row"]}>
          <button type="button">{heartIcon} <span>3</span> </button>
          <button type="button">{messageIcon} <span>4</span> </button>
        </div>
        <button type="button" className={styles["premiumTools__share"]}>
          {shareIcon2}
        </button>
      </div>
      <Claim />
    </div>
  );
};

export default Premium;
