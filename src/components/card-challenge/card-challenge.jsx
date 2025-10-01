import React from "react";
import styles from "./card-challenge.module.scss";
import image from "@/assets/images/app/challenges/1.webp";
import avatar1 from "@/assets/images/app/avatars/6.webp";
import avatar2 from "@/assets/images/app/avatars/7.webp";
import avatar3 from "@/assets/images/app/avatars/8.webp";

import { locationIcon } from "@/constants/SVG";
import { CustomButton } from "../custom-button/custom-button";

const CardChallenge = () => {
  return (
    <div className={styles["card"]}>
      <div className={styles["card__image"]}>
        <img src={image} alt="image" />
        <div className={styles["card__top"]}>
          <h5>
            # <b>Pueblos Mágicos</b>
          </h5>
          <div className={styles["card__location"]}>
            {locationIcon}
            Cenote Dos Ojos
          </div>
        </div>
      </div>

      <div className={styles["card__content"]}>
        <div className={styles["card__title"]}>
          <h4>Pueblos Mágicos</h4>
          <p>
            Embark on a colorful journey through Mexico’s Pueblos Mágicos, towns
            officially recognized for their cultural heritage, charm, and
            history.
          </p>
        </div>
        <div className={styles["card__row"]}>
          <div className={styles["card__col"]}>
            <h6>220 km</h6>
            <p>Distance</p>
          </div>
          <div className={styles["card__col"]}>
            <h6>Medium</h6>
            <p>Difficulty</p>
          </div>
          <div className={styles["card__col"]}>
            <h6>1,567</h6>
            <p>Visitors</p>
          </div>
          <div className={styles["card__col"]}>
            <h6>+200 XP</h6>
            <p>Reward</p>
          </div>
        </div>
        <div className={styles["cardJoin"]}>
          <div className={styles["cardJoin__row"]}>
            <div className={styles["cardJoin__item"]}>
              <img src={avatar1} alt="avatar" />
            </div>
            <div className={styles["cardJoin__item"]}>
              <img src={avatar2} alt="avatar" />
            </div>
            <div className={styles["cardJoin__item"]}>
              <img src={avatar3} alt="avatar" />
            </div>
          </div>
          <p>1,086 traveler join are participating</p>
        </div>
      </div>
      <div className={styles["card__foot"]}>
        <button type="button" className={styles["card__cancel"]}>
          Cancel
        </button>
        <div className={styles["card__foot-row"]}>
          <button type="button" className={styles["card__detail"]}>
            View <b>Detail</b>
          </button>
          <div className={styles["card__button"]}>
            <CustomButton
              title={"Start Challenge"}
              styleType={"uniqDark"}
              onClick={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardChallenge;
