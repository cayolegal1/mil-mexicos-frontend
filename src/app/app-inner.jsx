import { useLocation } from "react-router-dom";
import { Navigate, Route, Routes } from "react-router-dom";
import styles from "./app-inner.module.scss";
import Sidebar from "../components/sidebar/sidebar";
import { chatIcon, graphIcon, logoIcon, notifIcon } from "../constants/SVG";
import classNames from "classnames";
import { useEffect, useState } from "react";
import Settings from "./pages/settings/settings";
import Notifications from "@/components/notifications/notifications";
import ProfileMenu from "@/components/profile-menu/profile-menu";
import Discover from "./pages/discover/discover";
import Menu from "@/components/menu/menu";
import Stats from "./pages/stats/stats";
import Dashboard from "./pages/dashboard/dashboard";
import Profile from "./pages/profile/profile";
import ExploreChallenges from "./pages/explore-challenges/explore-challenges";
import Challenges from "./pages/challenges/challenges";
import UserProfile from "./pages/user-profile/user-profile";
import { Modal } from "@/components/modal/modal";
import { AnimatePresence } from "framer-motion";
import FilterPreferences from "@/components/filter-preferences/filter-preferences";
import CardChallenge from "@/components/card-challenge/card-challenge";
import Feed from "./pages/feed/feed";
import ChallengeDetail from "./pages/challenge-detail/challenge-detail";

const AppInner = () => {
  const [menu, setMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [sm, setSm] = useState(false);
  const [modal, setModal] = useState(null);

  const location = useLocation();
  const isFeedPage = location.pathname.includes("/feed");
  const isHomePage = location.pathname.includes("/dashboard");

  const getPageTitle = () => {
    const path = location.pathname.split("/").pop() || "";
    switch (path) {
      case "dashboard":
        return "Home";
      case "challenge-detail":
        return "Detail";
      case "explore-challenges":
        return "All Challenges";
      case "challenges":
        return (
          <>
            <span>My</span> Challenges
          </>
        );
      case "profile":
        return "My Profile";
      case "user-profile":
        return "User Profile";
      case "stats":
        return "My Stats";
      case "settings":
        return "My Settings";
      case "discover":
        return (
          <>
            Discover <span>Community</span>
          </>
        );
      case "feed":
        return "Feed";
      default:
        return "Dashboard";
    }
  };

  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);

  return (
    <>
      <Sidebar
        menu={menu}
        setMenu={setMenu}
        setShowProfileMenu={setShowProfileMenu}
        showProfileMenu={showProfileMenu}
        onSmToggle={setSm}
        sm={isFeedPage ? true : sm}
        isFeedPage={isFeedPage}
      />
      <Menu menu={menu} setMenu={setMenu} />
      <div
        className={classNames(
          styles["head"],
          sm && styles["big"],
          isFeedPage && styles["light"]
        )}
      >
        <div className={styles["head__title"]}>
          <div
            className={classNames(styles["burger"], menu && styles["active"])}
            id="menuBtn"
            onClick={() => setMenu(!menu)}
          >
            <span></span>
          </div>
          <h1>{getPageTitle()}</h1>
        </div>
        <div className={styles["head__buttons"]}>
          <div className={styles["headInfo"]}>
            {graphIcon}
            <p>54</p>
            <span></span>
          </div>
          <button type="button" className={styles["headPro"]}>
            <span>{logoIcon} Become Pro</span>
          </button>
          <div className={styles["head__actions"]}>
            <button type="button">{chatIcon}</button>
            <button
              type="button"
              data-trigger="notifications"
              onClick={() => setShowNotifications((prev) => !prev)}
            >
              {notifIcon} <span>9+</span>
            </button>
          </div>
        </div>
      </div>
      {showNotifications && (
        <Notifications setShowNotifications={setShowNotifications} />
      )}
      {showProfileMenu && (
        <ProfileMenu
          setShowProfileMenu={setShowProfileMenu}
          sm={sm || isFeedPage}
        />
      )}
      <div
        className={classNames(
          styles["app"],
          sm && styles["big"],
          isFeedPage && styles["light"],
          isHomePage && styles["base"]
        )}
      >
        <Routes>
          <Route path="dashboard" element={<Dashboard setModal={setModal} />} />
          <Route path="feed" element={<Feed />} />
          <Route path="challenge-detail" element={<ChallengeDetail />} />
          <Route path="explore-challenges" element={<ExploreChallenges />} />
          <Route path="challenges" element={<Challenges />} />
          <Route path="profile" element={<Profile />} />
          <Route path="user-profile" element={<UserProfile />} />
          <Route path="stats" element={<Stats />} />
          <Route path="settings" element={<Settings />} />
          <Route path="discover" element={<Discover />} />
          <Route path="*" element={<Navigate to="" replace={true} />} />
        </Routes>
      </div>
      <AnimatePresence>
        {modal === "filter-preferences" && (
          <Modal setModal={setModal} size={"big"}>
            <FilterPreferences setModal={setModal} />
          </Modal>
        )}
        {modal === "card-challenge" && (
          <Modal setModal={setModal}>
            <CardChallenge setModal={setModal} />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};

export default AppInner;
