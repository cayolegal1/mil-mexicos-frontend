import React from "react";
import styles from "./footer.module.scss";
import logo from "@/assets/images/logo.svg";

export default function Footer() {
  return (
    <footer className={styles["footer"]}>
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-logo"]}>
            <img src={logo} alt="logo" />
          </div>
          <ul className={styles["footer__inner-links"]}>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Challenges</a>
            </li>
            <li>
              <a href="#">Explore</a>
            </li>
            <li>
              <a href="#">Leaderboard</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
