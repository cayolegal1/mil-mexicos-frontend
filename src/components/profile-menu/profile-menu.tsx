import React, { useEffect, useRef } from "react";
import styles from "./profile-menu.module.scss";
import avatar from "@/assets/images/app/avatars/1.webp";
import { NavLink } from "react-router-dom";
import {
  colorWheel,
  helpIcon,
  logoutIcon,
  settingsIcon,
} from "@/constants/SVG";
import classNames from "classnames";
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

  const handleClick = () => {
    setShowProfileMenu(false);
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
          <img src={avatar} alt="avatar" />
        </div>
        <div className={styles["profile__name"]}>
          <h6>Sophia Williams</h6>
          <p>Traveller</p>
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
        <NavLink to="/" onClick={handleClick}>
          {logoutIcon}
          <b>Log out</b>
        </NavLink>
      </div>
    </div>
  );
};

export default ProfileMenu;
