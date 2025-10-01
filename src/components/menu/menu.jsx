import React from "react";
import styles from "./menu.module.scss";
import {
  burgerIcon,
  chatIcon,
  homeIcon,
  houseIcon,
  profileIcon,
  subscriptionIcon,
} from "@/constants/SVG";
import { NavLink } from "react-router-dom";

const Menu = ({ menu, setMenu }) => {
  return (
    <div className={styles["menu"]}>
      <NavLink to="/app/dashboard">{houseIcon}</NavLink>
      <NavLink to="/app/feed">{homeIcon}</NavLink>
      <NavLink to="/app/challenges">{subscriptionIcon}</NavLink>
      <NavLink to="/app/notification">{chatIcon}</NavLink>
      <NavLink to="/app/profile">{profileIcon}</NavLink>
      <button
        type="button"
        className={styles["burger"]}
        onClick={() => {
          setMenu(!menu);
        }}
      >
        {burgerIcon}
      </button>
    </div>
  );
};

export default Menu;
