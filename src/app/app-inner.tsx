import { useLocation, useNavigate } from "react-router-dom";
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
import ProtectedRoute from "../components/ProtectedRoute";
import { useUnreadCount } from "../hooks/useNotifications";
import { useAuth } from "../contexts/AuthContext";
import type { AppInnerProps, ModalType } from "@/types";

const AppInner: React.FC<AppInnerProps> = () => {
  const [menu, setMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [sm, setSm] = useState(false);
  const [modal, setModal] = useState<ModalType>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const isFeedPage = location.pathname.includes("/feed");
  const isHomePage = location.pathname.includes("/dashboard");
  const { user } = useAuth();
  const { unreadCount } = useUnreadCount();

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
            <p>{user?.totalXp || 0}</p>
            <span></span>
          </div>
          <button
            type="button"
            className={styles["headPro"]}
            onClick={() => navigate("/app/settings")}
          >
            <span>{logoIcon} Become Pro</span>
          </button>
          <div className={styles["head__actions"]}>
            <button type="button">{chatIcon}</button>
            <button
              type="button"
              data-trigger="notifications"
              onClick={() => setShowNotifications((prev) => !prev)}
            >
              {notifIcon} {unreadCount > 0 && <span>{unreadCount}+</span>}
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
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <Dashboard setModal={setModal} />
              </ProtectedRoute>
            }
          />
          <Route
            path="feed"
            element={
              <ProtectedRoute>
                <Feed />
              </ProtectedRoute>
            }
          />
          <Route
            path="challenge-detail/:id"
            element={
              <ProtectedRoute>
                <ChallengeDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="explore-challenges"
            element={
              <ProtectedRoute>
                <ExploreChallenges />
              </ProtectedRoute>
            }
          />
          <Route
            path="challenges"
            element={
              <ProtectedRoute>
                <Challenges />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="user-profile/:id"
            element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="stats"
            element={
              <ProtectedRoute>
                <Stats />
              </ProtectedRoute>
            }
          />
          <Route
            path="settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route
            path="discover"
            element={
              <ProtectedRoute>
                <Discover />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={<Navigate to="dashboard" replace={true} />}
          />
        </Routes>
      </div>
      <AnimatePresence>
        {modal === "filter-preferences" && (
          <Modal setModal={setModal} size={"big"}>
            <FilterPreferences setModal={setModal} />
          </Modal>
        )}
        {modal === "card-challenge" && (
          <Modal setModal={setModal} size={"big"}>
            <CardChallenge setModal={setModal} />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};

export default AppInner;
