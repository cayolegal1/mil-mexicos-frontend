import React, { useState, useMemo } from "react";
import styles from "./discover.module.scss";
import { filterIcon, lightIcon, searchBig, starIcon } from "@/constants/SVG";
import { useUsers } from "../../../hooks/useUsers";
import { useCheckins } from "../../../hooks/useCheckins";
import { useChallenges } from "../../../hooks/useChallenges";
import { CustomButton } from "@/components/custom-button/custom-button";

const Discover = () => {
  const { users } = useUsers();
  const { checkins } = useCheckins();
  const { challenges } = useChallenges();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // Get users with their checkin stats
  const usersWithStats = useMemo(() => {
    return users
      .map((user) => {
        const userCheckins = checkins.filter(
          (checkin) => checkin.userId === user.id
        );
        return {
          ...user,
          checkinsCount: userCheckins.length,
          totalDistance: userCheckins.reduce(
            (sum, checkin) => sum + (checkin.distance || 0),
            0
          ),
        };
      })
      .sort((a, b) => b.totalXp - a.totalXp); // Sort by XP
  }, [users, checkins]);

  // Filter users based on search term and active filter
  const filteredUsers = useMemo(() => {
    let filtered = usersWithStats;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (user.location &&
            user.location.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply category filter
    if (activeFilter !== "all") {
      filtered = filtered.filter((user) => {
        const userCheckins = checkins.filter(
          (checkin) => checkin.userId === user.id
        );
        return userCheckins.some(
          (checkin) => checkin.challenge?.category === activeFilter
        );
      });
    }

    return filtered;
  }, [usersWithStats, searchTerm, activeFilter, checkins]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className={styles["discover"]}>
      <div className={styles["search"]}>
        {searchBig}
        <input
          type="search"
          placeholder="Search by name, username, or city..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>
      <div className={styles["discoverTabs"]}>
        <button
          type="button"
          className={activeFilter === "all" ? styles["active"] : ""}
          onClick={() => handleFilterChange("all")}
        >
          {filterIcon}
          All Users
        </button>
        <button
          type="button"
          className={activeFilter === "featured" ? styles["active"] : ""}
          onClick={() => handleFilterChange("featured")}
        >
          Featured
        </button>
        <button
          type="button"
          className={activeFilter === "Ancient Wonders" ? styles["active"] : ""}
          onClick={() => handleFilterChange("Ancient Wonders")}
        >
          🏛️ Ancient Wonders
        </button>
        <button
          type="button"
          className={
            activeFilter === "Coastal Paradise" ? styles["active"] : ""
          }
          onClick={() => handleFilterChange("Coastal Paradise")}
        >
          🏖️ Coastal Paradise
        </button>
        <button
          type="button"
          className={
            activeFilter === "Mountain Explorer" ? styles["active"] : ""
          }
          onClick={() => handleFilterChange("Mountain Explorer")}
        >
          🏔️ Mountain Explorer
        </button>
      </div>
      <div className={styles["discover__col"]}>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((item, index) => {
            return <Card itemData={item} key={index} />;
          })
        ) : (
          <div className={styles["card"]}>
            <div className={styles["cardTop"]}>
              <div className={styles["cardTop__main"]}>
                <div className={styles["cardProfile"]}>
                  <div className={styles["cardProfile__name"]}>
                    <h6>No users found</h6>
                    <p>
                      {searchTerm
                        ? `No users match "${searchTerm}"`
                        : "Check back later for new explorers!"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
const Card = ({ itemData }) => {
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    // TODO: Implement follow functionality with backend
    console.log(
      `${isFollowing ? "Unfollowing" : "Following"} ${itemData.name}`
    );
  };

  const handleMessage = () => {
    // TODO: Implement messaging functionality
    console.log(`Messaging ${itemData.name}`);
  };

  const handleLike = () => {
    // TODO: Implement like functionality
    console.log(`Liked ${itemData.name}`);
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["cardTop"]}>
        <div className={styles["cardTop__main"]}>
          <div className={styles["cardProfile"]}>
            <div className={styles["cardProfile__avatar"]}>
              <img
                src={itemData.avatar || "/default-avatar.png"}
                alt="avatar"
              />
              <span></span>
            </div>
            <div className={styles["cardProfile__name"]}>
              <h6>{itemData.name}</h6>
              <div className={styles["cardProfile__row"]}>
                {itemData.subscriptionTier !== "free" && (
                  <div className={styles["cardProfile__pro"]}>
                    <span>PRO</span>
                  </div>
                )}
                <p>{itemData.location || "No location"}</p>
              </div>
            </div>
          </div>
          <div className={styles["cardTop__row"]}>
            <div className={styles["cardTop__info"]}>
              <div className={styles["cardTop__col"]}>
                <h6>{itemData.totalDistance?.toLocaleString() || 0} km</h6>
                <p>Distance</p>
              </div>
              <div className={styles["cardTop__col"]}>
                <h6>{itemData.totalChallenges || 0}</h6>
                <p>Challenges</p>
              </div>
              <div className={styles["cardTop__col"]}>
                <h6>
                  {starIcon} {itemData.checkinsCount || 0}
                </h6>
                <p>Places Visited</p>
              </div>
              <div className={styles["cardTop__col"]}>
                <h6>{itemData.totalXp || 0}</h6>
                <p>XP</p>
              </div>
            </div>
            <div className={styles["cardTop__tags"]}>
              <div className={styles["cardTop__tag"]}>
                Level {itemData.level || 1}
              </div>
              <button type="button" onClick={handleLike}>
                +1
              </button>
            </div>
          </div>
        </div>
        <div className={styles["cardTop__buttons"]}>
          <CustomButton
            title={isFollowing ? "Following" : "Follow"}
            styleType={isFollowing ? "uniqDark" : "uniq"}
            onClick={handleFollow}
          />
          <CustomButton
            title="Message"
            styleType="uniqDark"
            icon={lightIcon}
            iconPos={"left"}
            onClick={handleMessage}
          />
        </div>
      </div>
      <div className={styles["card__row"]}>
        {/* Show user's recent check-ins if available */}
        {itemData.recentCheckins && itemData.recentCheckins.length > 0 ? (
          itemData.recentCheckins.slice(0, 3).map((checkin) => (
            <div className={styles["cardImage"]} key={checkin.id}>
              <div className={styles["cardImage__inner"]}>
                <img
                  src={checkin.image || "/default-placeholder.png"}
                  alt="checkin"
                />
              </div>
            </div>
          ))
        ) : (
          <div className={styles["cardImage"]}>
            <div className={styles["cardImage__inner"]}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#f0f0f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#666",
                }}
              >
                No photos yet
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Discover;
