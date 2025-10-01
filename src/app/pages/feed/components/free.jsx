import React from "react";
import styles from "../feed.module.scss";
import { copyIcon, emailIcon, linkedin, twitter } from "@/constants/SVG";

const Free = () => {
  return (
    <div className={styles["free"]}>
      <div className={styles["free__title"]}>
        <h4>You are on the free feaure:</h4>
      </div>
      <div className={styles["tablo"]}>
        <h4>30,325</h4>
        <p>join with other premium user</p>
      </div>
      <div className={styles["free__content"]}>
        <p>
          Thank you for your support while we work with early beta members to
          refine the experience.
        </p>
        <button type="button">
          <span>Become Premium Member</span>
        </button>
      </div>
      <div className={styles["move"]}>
        <div className={styles["move__title"]}>
          <h5>Move up the Home Community by referring your friends</h5>
          <p>The more friends that join, the sooner you will get access.</p>
        </div>
        <div className={styles["moveInput__wrapper"]}>
          <div className={styles["moveInput"]}>
            <input
              type="text"
              defaultValue={"https://on.milmexico.com/nMT8nt"}
            />
          </div>
          <button type="button">
            {copyIcon}
            <span>Copy link</span>
          </button>
        </div>

        <div className={styles["move__social"]}>
          <a href="#">{emailIcon}</a>
          <a href="#">{linkedin}</a>
          <a href="#">{twitter}</a>
        </div>
      </div>
    </div>
  );
};

export default Free;
