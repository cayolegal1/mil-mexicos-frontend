import React, { useState, useEffect } from "react";
import styles from "./user-profile.module.scss";
import Head from "./components/head";
import { dribbble, linkedin, locationNew, twitter } from "@/constants/SVG";
import Overview from "./components/overview";
import Achievements from "./components/achievements";
import About from "./components/about";
import List from "./components/list";
import { useParams, useNavigate } from "react-router-dom";
import { apiService } from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      // Validate that we have an ID
      if (!id) {
        setError("User ID is required");
        setLoading(false);
        return;
      }

      const userId = parseInt(id);
      
      if (isNaN(userId)) {
        setError("Invalid user ID");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await apiService.getUserById(userId);
        setUserData(data);
      } catch (error: any) {
        console.error("Error fetching user data:", error);
        setError(error.message || "Failed to load user profile");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>Loading user profile...</p>
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'red', marginBottom: '20px' }}>
          {error || "User not found"}
        </p>
        <button onClick={() => navigate('/app/dashboard')}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  const userId = parseInt(id!);

  return (
    <div className={styles["profile"]}>
      <Head userId={userId} userData={userData} />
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
            {userData.location || "Location not set"}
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
