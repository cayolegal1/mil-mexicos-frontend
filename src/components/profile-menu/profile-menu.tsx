import React, { useEffect, useRef } from "react";
import styles from "./profile-menu.module.scss";
import avatar from "@/assets/images/app/avatars/1.webp";
import { NavLink, useNavigate } from "react-router-dom";
import {
  colorWheel,
  helpIcon,
  logoutIcon,
  settingsIcon,
} from "@/constants/SVG";
import classNames from "classnames";
import { useAuth } from "../../contexts/AuthContext";
import type { ProfileMenuProps } from "@/types";

interface ProfileMenuComponentProps extends ProfileMenuProps {
  setShowProfileMenu: (show: boolean) => void;
  sm?: boolean;
}

const ProfileMenu: React.FC<ProfileMenuComponentProps> = ({
  setShowProfileMenu,
  sm,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleClick = () => {
    setShowProfileMenu(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/auth/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (e.target.closest("[data-trigger='profile-menu']")) return;
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [setShowProfileMenu]);

  return (
    <div
      className={classNames(styles["profileMenu"], sm && styles["sm"])}
      ref={menuRef}
    >
      <div className={styles["profile__user"]}>
        <div className={styles["profile__avatar"]}>
          <img src={user?.avatar || avatar} alt="avatar" />
        </div>
        <div className={styles["profile__name"]}>
          <h6>{user?.name || "User"}</h6>
          <p>Level {user?.level || 1} • {user?.totalXp || 0} XP</p>
        </div>
      </div>
      <div className={styles["profile__group"]}>
        <NavLink to="/app/challenges" onClick={handleClick}>
          {colorWheel}
          <b>My Challenges</b>
        </NavLink>
        <NavLink to="/app/settings" onClick={handleClick}>
          {settingsIcon}
          <b>Settings</b>
        </NavLink>
      </div>
      <div className={styles["profile__group"]}>
        <NavLink to="/" onClick={handleClick}>
          {helpIcon}
          <b>Help</b>
        </NavLink>
        <button type="button" onClick={handleLogout}>
          {logoutIcon}
          <b>Log out</b>
        </button>
      </div>
    </div>
  );
};

export default ProfileMenu;
