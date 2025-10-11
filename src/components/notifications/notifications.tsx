import React, { useEffect, useRef } from "react";
import styles from "./notifications.module.scss";
import { dotsIcon } from "@/constants/SVG";
import { notificationsList } from "@/constants/modul";
import classNames from "classnames";
import logo from "@/assets/images/app/logo-circle.svg";
import type { NotificationItem, NotificationsProps } from "@/types";

interface NotifItemProps {
  itemData: NotificationItem;
}

const NotifItem: React.FC<NotifItemProps> = ({ itemData }) => {
  return (
    <div className={classNames(styles["notifItem"], styles[itemData.status])}>
      <div className={styles["notifItem__icon"]}>
        <img src={logo} alt="logo" />
      </div>
      <div className={styles["notifItem__text"]}>
        <h6>{itemData.title}</h6>
        <p>{itemData.text}</p>
        <p className={styles["sm"]}>{itemData.time}</p>
      </div>
    </div>
  );
};

interface NotificationsComponentProps extends NotificationsProps {
  setShowNotifications: (show: boolean) => void;
}

const Notifications: React.FC<NotificationsComponentProps> = ({
  setShowNotifications,
}) => {
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-trigger='notifications']")) return;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [setShowNotifications]);

  return (
    <div className={styles["notif"]} ref={notifRef}>
      <div className={styles["notif__head"]}>
        <h4>Notifications</h4>
        <button type="button">{dotsIcon}</button>
      </div>
      <div className={styles["notif__title"]}>
        <p>Earlier</p>
      </div>
      <div className={styles["notif__content"]}>
        {notificationsList.map((item, index) => (
          <NotifItem itemData={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Notifications;
