import React, { useEffect, useRef } from "react";
import styles from "./notifications.module.scss";
import { dotsIcon } from "@/constants/SVG";
import classNames from "classnames";
import logo from "@/assets/images/app/logo-circle.svg";
import { useNotifications } from "../../hooks/useNotifications";
import type { NotificationItem, NotificationsProps } from "@/types";

interface NotifItemProps {
  itemData: NotificationItem;
}

const NotifItem: React.FC<NotifItemProps> = ({ itemData }) => {
  return (
    <div className={classNames(styles["notifItem"], itemData.status && styles[itemData.status])}>
      <div className={styles["notifItem__icon"]}>
        <img src={logo} alt="logo" />
      </div>
      <div className={styles["notifItem__text"]}>
        <h6>{itemData.title}</h6>
        <p>{itemData.text}</p>
        <p className={styles["sm"]}>{itemData.time || itemData.date}</p>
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
  const { notifications, loading, markAllAsRead } = useNotifications();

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

  const handleMarkAllAsRead = async () => {
    await markAllAsRead();
  };

  return (
    <div className={styles["notif"]} ref={notifRef}>
      <div className={styles["notif__head"]}>
        <h4>Notifications</h4>
        <button type="button" onClick={handleMarkAllAsRead}>
          Mark all as read
        </button>
      </div>
      <div className={styles["notif__title"]}>
        <p>Recent</p>
      </div>
      <div className={styles["notif__content"]}>
        {loading ? (
          <div>Loading notifications...</div>
        ) : notifications.length > 0 ? (
          notifications.map((item) => (
            <NotifItem 
              itemData={{
                id: item.id.toString(),
                title: item.title,
                text: item.message,
                date: new Date(item.createdAt).toLocaleDateString(),
                time: new Date(item.createdAt).toLocaleTimeString(),
                status: item.isRead ? 'read' : 'unread'
              }} 
              key={item.id} 
            />
          ))
        ) : (
          <div>No notifications</div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
