import React, { useState } from "react";
import styles from "../feed.module.scss";
import avatar from "@/assets/images/app/avatars/1.webp";
import { CustomButton } from "@/components/custom-button/custom-button";
import Free from "./free";
import Premium from "./premium";

const Challenge = () => {
  const [challengeType] = useState("premium");

  return (
    <div className={styles["challenge"]}>
      <div className={styles["challenge__head"]}>
        <button type="button" className={styles["active"]}>
          <b>For you</b>{" "}
          <span className={styles["soon"]}>
            <strong>Coming Soon</strong>
          </span>
        </button>
        <button type="button">
          <b>Challenge</b> <span className={styles["beta"]}>Beta</span>
        </button>
      </div>
      <div className={styles["challengeTop"]}>
        <div className={styles["challengeTop__content"]}>
          <div className={styles["challengeTop__avatar"]}>
            <img src={avatar} alt="avatar" />
          </div>
          <h5>What's going on, Sophia?</h5>
        </div>
        <CustomButton
          title="Post"
          styleType="uniqDark"
          onClick={() => {}}
          disabled={true}
        />
      </div>
      <div className={styles["challenge__body"]}>
        {challengeType === "premium" && <Premium />}
        {challengeType === "free" && <Free />}
      </div>
    </div>
  );
};

export default Challenge;
