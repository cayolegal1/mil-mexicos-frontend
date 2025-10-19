import React, { useState } from "react";
import styles from "./profile.module.scss";
import Head from "./components/head";
import { dribbble, linkedin, locationNew, twitter } from "@/constants/SVG";
import Overview from "./components/overview";
import Achievements from "./components/achievements";
import About from "./components/about";
import { useAuth } from "@/contexts/AuthContext";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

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
            {user.location || "No location set"}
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
    </div>
  );
};

export default Profile;
