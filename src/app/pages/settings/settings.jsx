import React, { useState } from "react";
import styles from "./settings.module.scss";
import {
  accountIcon,
  checkStar,
  emailIcon,
  helpIcon,
  logoutIcon,
  subscriptionIcon,
} from "@/constants/SVG";
import Account from "./components/account";
import Subscription from "./components/subscription";
import Preferences from "./components/preferences";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("account");
  return (
    <div className={styles["settings"]}>
      <div className={styles["menu"]}>
        <div className={styles["menu__inner"]}>
          <button
            type="button"
            className={activeTab === "account" ? styles["active"] : ""}
            onClick={() => setActiveTab("account")}
          >
            {accountIcon}
            Account
          </button>
          <button
            type="button"
            className={activeTab === "subscription" ? styles["active"] : ""}
            onClick={() => setActiveTab("subscription")}
          >
            {subscriptionIcon}
            Subscription
          </button>
          <button
            type="button"
            className={activeTab === "preferences" ? styles["active"] : ""}
            onClick={() => setActiveTab("preferences")}
          >
            {emailIcon}
            Email Preferences
          </button>
          <button type="button">
            {helpIcon}
            Help
          </button>
          <button type="button">
            {checkStar}
            Connected Accounts
          </button>
          <button type="button">
            {logoutIcon}
            Log Out
          </button>
        </div>
      </div>
      <div className={styles["content"]}>
        <div className={styles["content__inner"]}>
          {activeTab === "account" && <Account />}
          {activeTab === "subscription" && <Subscription />}
          {activeTab === "preferences" && <Preferences />}
        </div>
      </div>
    </div>
  );
};

export default Settings;
