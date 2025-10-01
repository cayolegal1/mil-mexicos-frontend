import React, { useState } from "react";
import styles from "./admin.module.scss";
import AdminSidebar from "@/components/admin-sidebar/admin-sidebar";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Dashboard from "./pages/dashboard/dashboard";
import UserManagement from "./pages/user-management/user-management";
import { CustomButton } from "@/components/custom-button/custom-button";

import { calendarIcon, downloadIcon, plusIcon } from "@/constants/SVG";
import ModerationPanel from "./pages/moderation-panel/moderation-panel";
import ChallengeManagement from "./pages/challenge-management/challenge-management";
import LocationManagement from "./pages/location-management/location-management";
import Analytics from "./pages/analytics/analytics";

const Admin = () => {
  const [menu, setMenu] = useState(false);
  const location = useLocation();

  const pageConfig = {
    "/admin/dashboard": {
      title: "Admin Dashboard",
      subtitle: "Monitor and manage your MilMexicos platform",
      info: {
        icon: calendarIcon,
        text: "Last updated: 4/9/2025",
      },
      buttons: [
        {
          title: "Export Report",
          styleType: "light",
          icon: downloadIcon,
        },
        {
          title: "Add New Challenge",
          styleType: "new",
          icon: plusIcon,
        },
      ],
    },
    "/admin/user-management": {
      title: "User Management",
      subtitle: "Monitor and manage your MilMexicos platform",
      info: {
        text: "Total: 4 users",
      },
      buttons: [
        {
          title: "Export",
          styleType: "light",
          icon: downloadIcon,
        },
        {
          title: "Add New User",
          styleType: "new",
          icon: plusIcon,
        },
      ],
    },
    "/admin/moderation-panel": {
      title: "Moderation Panel",
      subtitle: "Review reported content and pending check-ins",
      info: {
        text: "Total: 4 users",
      },
      buttons: [
        {
          title: "Export",
          styleType: "light",
          icon: downloadIcon,
        },
      ],
    },
    "/admin/challenge-management": {
      title: "Challenge Management",
      subtitle: "Create and manage challenges for your platform",
      info: {
        text: "Total: 3 challenges",
      },
      buttons: [
        {
          title: "Export",
          styleType: "light",
          icon: downloadIcon,
        },
        {
          title: "Create Challenge",
          styleType: "new",
          icon: plusIcon,
        },
      ],
    },
    "/admin/location-management": {
      title: "Pin & Location Management",
      subtitle: "Manage locations, pins, and check-in areas",
      info: null,
      buttons: [
        {
          title: "Export",
          styleType: "light",
          icon: downloadIcon,
        },
        {
          title: "Add Location",
          styleType: "new",
          icon: plusIcon,
        },
      ],
    },
    "/admin/analytics": {
      title: "Analytics & Reports",
      subtitle: "Detailed insights and performance metrics",
      info: null,
      buttons: [
        {
          title: "Export",
          styleType: "light",
          icon: downloadIcon,
        },
        {
          title: "Schedule Report",
          styleType: "new",
          icon: plusIcon,
        },
      ],
    },
  };

  const currentPage = pageConfig[location.pathname] || {
    title: "Admin",
    subtitle: "Manage the platform",
    info: null,
    buttons: [],
  };

  return (
    <>
      <AdminSidebar menu={menu} setMenu={setMenu} />
      <div className={styles["admin"]}>
        <div className={styles["head"]}>
          <div className={styles["head__title"]}>
            <h1 className="sm">{currentPage.title}</h1>
            <p>{currentPage.subtitle}</p>
            {currentPage.info && (
              <div className={styles["head__info"]}>
                {currentPage.info.icon && currentPage.info.icon}
                {currentPage.info.text}
              </div>
            )}
          </div>
          <div className={styles["head__side"]}>
            {currentPage.buttons.length > 0 && (
              <div className={styles["head__buttons"]}>
                {currentPage.buttons.map((btn, i) => (
                  <CustomButton
                    key={i}
                    title={btn.title}
                    styleType={btn.styleType}
                    icon={btn.icon}
                    iconPos={"left"}
                    onClick={() => {}}
                  />
                ))}
              </div>
            )}
            <div
              className={styles["burger"]}
              onClick={() => setMenu((prev) => !prev)}
            >
              <span></span>
            </div>
          </div>
        </div>

        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="user-management" element={<UserManagement />} />
          <Route path="moderation-panel" element={<ModerationPanel />} />
          <Route
            path="challenge-management"
            element={<ChallengeManagement />}
          />
          <Route path="location-management" element={<LocationManagement />} />
          <Route path="analytics" element={<Analytics />} />

          <Route
            path="*"
            element={<Navigate to="dashboard" replace={true} />}
          />
        </Routes>
      </div>
    </>
  );
};

export default Admin;
