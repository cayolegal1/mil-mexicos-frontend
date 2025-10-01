import React from "react";
import styles from "../settings.module.scss";
import { graphLight, tickIcon } from "@/constants/SVG";
import logo from "@/assets/images/app/pro-logo.svg";

const Subscription = () => {
  return (
    <>
      <div className={styles["subs"]}>
        <div className={styles["subs__title"]}>
          <h4>Subscription</h4>
          <p>
            Manage your Mil Mexicos Pro subscription and billing information
          </p>
        </div>
        <div className={styles["subsPlan"]}>
          <div className={styles["subsPlan__text"]}>
            <h4>Free</h4>
            <p>$0 USD / month</p>
          </div>
          <div className={styles["subsPlan__tag"]}>Current Plan</div>
        </div>
        <div className={styles["subsMain"]}>
          <div className={styles["subsContent"]}>
            <div className={styles["subsContent__inner"]}>
              <div className={styles["subsContent__icon"]}>
                  <img src={logo} alt="logo" />
              </div>
              <div className={styles["subsContent__title"]}>
                <h3>
                  Go <b>Pro Explorer</b>
                </h3>
              </div>
              <div className={styles["subsContent__price"]}>
                <h3>
                  $9.99 <span>/month</span>
                </h3>{" "}
                {graphLight}
              </div>
              <ul>
                <li>
                  {tickIcon}
                  <p>Everything in Explorer</p>
                </li>
                <li>
                  {tickIcon}
                  <p>Home Community feed access</p>
                </li>
                <li>
                  {tickIcon}
                  <p>Advanced analytics & stats</p>
                </li>
                <li>
                  {tickIcon}
                  <p>Premium exclusive challenges</p>
                </li>
              </ul>
              <div className={styles["subsContent__foot"]}>
                <button type="button">
                  <span>Become a member</span>
                </button>
                <p>Applicable taxes will be added at checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Subscription;
