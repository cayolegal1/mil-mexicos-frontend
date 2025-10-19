import React from "react";
import logo from "@/assets/images/logo.svg";
import logoMark from "@/assets/images/logomark.ico";
import avatar from "@/assets/images/app/avatars/1.webp";
import styles from "./sidebar.module.scss";
import {
  backIcon,
  chatIcon,
  chevronRight,
  discoverIcon,
  homeIcon,
  houseIcon,
  profileIcon,
  statsIcon,
  subscriptionIcon,
} from "@/constants/SVG";
import { Link, NavLink } from "react-router-dom";
import classNames from "classnames";
import type { SidebarProps } from "@/types";
import { useAuth } from "@/contexts/AuthContext";

const Sidebar: React.FC<SidebarProps> = ({
  menu,
  setMenu,
  showProfileMenu,
  setShowProfileMenu,
  onSmToggle,
  sm,
  isFeedPage,
}) => {
  const { user } = useAuth();

  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };

  return (
    <aside
      className={classNames(
        styles["sidebar"],
        menu && styles["active"],
        sm && styles["sm"]
      )}
      onClick={close}
    >
      <div className={styles["sidebar__inner"]}>
        <div className={styles["sidebar__top"]}>
          <Link to="/" className={styles["logo"]}>
            <img src={logo} alt="logo" />
            <img className={styles["sm"]} src={logoMark} alt="logo" />
          </Link>
          {!isFeedPage && (
            <div
              className={styles["sidebar__back"]}
              onClick={() => onSmToggle(!sm)}
            >
              {backIcon}
            </div>
          )}
        </div>

        <div
          className={classNames(
            styles["profile"],
            showProfileMenu && styles["active"]
          )}
          data-trigger="profile-menu"
          onClick={() => setShowProfileMenu(!showProfileMenu)}
        >
          <div className={styles["profile__button"]}>
            <div className={styles["profile__avatar"]}>
              <img src={user?.avatar || avatar} alt="avatar" />
            </div>
            <div className={styles["profile__name"]}>
              <h6>{user?.name || "Loading..."}</h6>
              <p>
                {user?.subscriptionTier === "free"
                  ? "Free User"
                  : user?.subscriptionTier === "tier1"
                  ? "Pro User"
                  : "Premium User"}
              </p>
            </div>
            <span>{chevronRight}</span>
          </div>
        </div>

        <div className={styles["sidebar__links"]}>
          <div className={styles["sidebar__col"]}>
            <NavLink to="/app/dashboard">
              {houseIcon}
              <b>Home</b>
            </NavLink>
            <NavLink to="/app/feed">
              {homeIcon}
              <b>Feed</b>
              <span>Pro</span>
            </NavLink>
            <NavLink to="/app/challenges">
              {subscriptionIcon}
              <b>My Challenges</b>
            </NavLink>
            <NavLink to="/app/notification">
              {chatIcon}
              <b>Notification</b>
            </NavLink>
          </div>
          <div className={styles["sidebar__col"]}>
            <div className={styles["sidebar__col-title"]}>
              <h6>Identity</h6>
            </div>
            <NavLink to="/app/profile">
              {profileIcon}
              <b>Profile</b>
            </NavLink>
            <NavLink to="/app/stats">
              {statsIcon}
              <b>Stats</b>
            </NavLink>
          </div>
          <div className={styles["sidebar__col"]}>
            <div className={styles["sidebar__col-title"]}>
              <h6>Other</h6>
            </div>
            <NavLink to="/app/discover">
              {discoverIcon}
              <b>Discover</b>
            </NavLink>
          </div>
        </div>

        <div className={styles["sidebarPro"]}>
          <h6>Becoming Pro</h6>
          <div className={styles["sidebarPro__button"]}>
            <span></span>
            Get PRO Today
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
