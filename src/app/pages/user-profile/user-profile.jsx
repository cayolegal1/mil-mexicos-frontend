import React, { useState } from "react";
import styles from "./user-profile.module.scss";
import Head from "./components/head";
import { dribbble, linkedin, locationNew, twitter } from "@/constants/SVG";
import Overview from "./components/overview";
import Achievements from "./components/achievements";
import About from "./components/about";
import List from "./components/list";
const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className={styles["profile"]}>
      <Head />
      <div className={styles["profileTab"]}>
        <div className={styles["profileTab__row"]}>
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={activeTab === "overview" ? styles["active"] : ""}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("achievements")}
            className={activeTab === "achievements" ? styles["active"] : ""}
          >
            Badge & Achievements
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("about")}
            className={activeTab === "about" ? styles["active"] : ""}
          >
            About
          </button>
        </div>
        <div className={styles["profileTab__side"]}>
          <div className={styles["profileTab__location"]}>
            {locationNew}
            Jakarta, Indonesia
          </div>
          <div className={styles["profileTab__social"]}>
            <a href="#">{linkedin}</a>
            <a href="#">{twitter}</a>
            <a href="#">{dribbble}</a>
          </div>
        </div>
      </div>

      {activeTab === "overview" && <Overview />}
      {activeTab === "achievements" && <Achievements />}
      {activeTab === "about" && <About />}
      <List />
    </div>
  );
};

export default UserProfile;
