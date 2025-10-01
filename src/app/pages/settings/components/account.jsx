import React from "react";
import styles from "../settings.module.scss";
import { editIcon, trashIcon2 } from "@/constants/SVG";

const Account = () => {
  return (
    <div className={styles["account"]}>
      <div className={styles["account__title"]}>
        <h4>Account Information</h4>
      </div>
      <div className={styles["account__group"]}>
        <div className={styles["input__outer"]}>
          <p>Email</p>
          <div className={styles["input"]}>
            <input type="email" defaultValue={"Sophiaxsidik@gmail.com"} />
            <button type="button">{editIcon}</button>
          </div>
        </div>
        <div className={styles["input__outer"]}>
          <p>Birthdate</p>
          <div className={styles["input"]}>
            <input type="date" placeholder="MM/YYYY/DD" />
            <button type="button">{editIcon}</button>
          </div>
        </div>
      </div>
      <div className={styles["account__group"]}>
        <div className={styles["account__title"]}>
          <h4>Personal Information</h4>
          <p>This information will appear on all future invoices</p>
        </div>
        <div className={styles["input__outer"]}>
          <p>Your address</p>
          <div className={styles["input"]}>
            <input
              type="text"
              placeholder="For compliance and tax purposesSophiaxsidik@gmail.com"
            />
            <button type="button">{editIcon}</button>
          </div>
        </div>
        <div className={styles["input__outer"]}>
          <p>Your phone number</p>
          <div className={styles["input"]}>
            <input type="tel" placeholder="X(XXX) XXX – XXXX" />
            <button type="button">{editIcon}</button>
          </div>
        </div>
      </div>
      <div className={styles["account__foot"]}>
        <button type="button">
          {trashIcon2}
          Delete account
        </button>
      </div>
    </div>
  );
};

export default Account;
