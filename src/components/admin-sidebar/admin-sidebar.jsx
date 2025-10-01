import React from "react";
import logo from "@/assets/images/logo-light.svg";
import avatar from "@/assets/images/reviews/1.webp";
import styles from "./admin-sidebar.module.scss";
import {
  chartIcon,
  dashboardIcon,
  locationIcon,
  shieldIcon,
  targetIcon,
  usersIcon,
} from "@/constants/SVG";
import { Link, NavLink } from "react-router-dom";
import classNames from "classnames";

const AdminSidebar = ({ menu, setMenu }) => {
  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };
  return (
    <aside
      className={classNames(styles["sidebar"], menu && styles["active"])}
      onClick={close}
    >
      <div className={styles["sidebar__inner"]}>
        <div className={styles["sidebar__top"]}>
          <Link to="/" className={styles["sidebar__logo"]}>
            <img src={logo} alt="logo" />
          </Link>
        </div>
        <div className={styles["sidebar__links"]}>
          <div className={styles["sidebar__col"]}>
            <h6>Overview</h6>
            <NavLink to="/admin/dashboard">
              {dashboardIcon}
              Dashboard
            </NavLink>
          </div>
          <div className={styles["sidebar__col"]}>
            <h6>User Management</h6>
            <NavLink to="/admin/user-management">
              {usersIcon}
              User Management
              <span>247</span>
            </NavLink>
            <NavLink to="/admin/moderation-panel">
              {shieldIcon}
              Moderation Panel
              <span>12</span>
            </NavLink>
          </div>
          <div className={styles["sidebar__col"]}>
            <h6>Content Management</h6>
            <NavLink to="/admin/challenge-management">
              {targetIcon}
              Challenge Management
            </NavLink>
            <NavLink to="/admin/location-management">
              {locationIcon}
              Pin & LocationManagement
            </NavLink>
          </div>
          <div className={styles["sidebar__col"]}>
            <h6>Analytics</h6>
            <NavLink to="/admin/analytics">
              {chartIcon}
              Analytics & Reports
            </NavLink>
          </div>
        </div>
        <div className={styles["sidebar__foot"]}>
          <div className={styles["profile"]}>
            <div className={styles["profile__avatar"]}>
              <img src={avatar} alt="avatar" />
              <p>AD</p>
            </div>
            <div className={styles["profile__name"]}>
              <h6>Admin User</h6>
              <p>Super Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
