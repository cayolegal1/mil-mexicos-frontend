import React from "react";
import styles from "../feed.module.scss";
import { copyIcon, emailIcon, linkedin, twitter } from "@/constants/SVG";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Free = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return <div>Loading...</div>;
  }

  const referralLink = `https://milmexico.com/invite/${user.id}`;

  const handleUpgrade = () => {
    // Navigate to settings page where subscription is managed
    navigate("/app/settings");
  };

  return (
    <div className={styles["free"]}>
      <div className={styles["free__title"]}>
        <h4>You are on the free feature:</h4>
      </div>
      <div className={styles["tablo"]}>
        <h4>{user.totalXp}</h4>
        <p>XP earned • Level {user.level}</p>
      </div>
      <div className={styles["free__content"]}>
        <p>
          Thank you for your support while we work with early beta members to
          refine the experience. Upgrade to Pro to unlock the full feed and
          connect with other explorers.
        </p>
        <button type="button" onClick={handleUpgrade}>
          <span>Become Premium Member</span>
        </button>
      </div>
      <div className={styles["move"]}>
        <div className={styles["move__title"]}>
          <h5>Move up the Home Community by referring your friends</h5>
          <p>The more friends that join, the sooner you will get access.</p>
        </div>
        <div className={styles["moveInput__wrapper"]}>
          <div className={styles["moveInput"]}>
            <input type="text" value={referralLink} readOnly />
          </div>
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(referralLink)}
          >
            {copyIcon}
            <span>Copy link</span>
          </button>
        </div>

        <div className={styles["move__social"]}>
          <a
            href={`mailto:?subject=Join me on MilMéxico&body=Check out this amazing app: ${referralLink}`}
          >
            {emailIcon}
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
              referralLink
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {linkedin}
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=Join me on MilMéxico&url=${encodeURIComponent(
              referralLink
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {twitter}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Free;
