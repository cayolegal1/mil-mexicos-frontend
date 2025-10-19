import React from "react";
import styles from "./challenge-detail-modal.module.scss";
import { Challenge } from "@/types";
import { CustomButton } from "@/components/custom-button/custom-button";

interface ChallengeDetailModalProps {
  challenge: Challenge;
  onClose: () => void;
  onStartChallenge: () => void;
  onViewDetail: () => void;
}

const ChallengeDetailModal: React.FC<ChallengeDetailModalProps> = ({
  challenge,
  onClose,
  onStartChallenge,
  onViewDetail,
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "#4CAF50";
      case "medium":
        return "#FF9800";
      case "hard":
        return "#F44336";
      default:
        return "#9E9E9E";
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "Easy";
      case "medium":
        return "Medium";
      case "hard":
        return "Hard";
      default:
        return difficulty;
    }
  };

  return (
    <div className={styles["modal-overlay"]}>
      <div className={styles["modal"]}>
        <div className={styles["modal__image"]}>
          <img
            src={challenge.image || "/default-challenge-image.jpg"}
            alt={challenge.title}
          />
          <div className={styles["modal__image-overlay"]}>
            <div className={styles["modal__category"]}>
              <span className={styles["category-tag"]}>
                # {challenge.category}
              </span>
            </div>
            <div className={styles["modal__location"]}>
              <span className={styles["location-tag"]}>
                © {challenge.location?.name || "Cenote Dos Ojos"}
              </span>
            </div>
          </div>
          <div className={styles["modal__title-overlay"]}>
            <h2 className={styles["challenge-title"]}>PUEBLO MÁGICO</h2>
            <p className={styles["challenge-subtitle"]}>México</p>
          </div>
        </div>

        <div className={styles["modal__content"]}>
          <div className={styles["modal__description"]}>
            <p>{challenge.description}</p>
          </div>

          <div className={styles["modal__metrics"]}>
            <div className={styles["metric"]}>
              <div
                className={styles["metric__value"]}
                style={{ color: "#00BCD4" }}
              >
                220 km
              </div>
              <div className={styles["metric__label"]}>Distance</div>
            </div>
            <div className={styles["metric"]}>
              <div
                className={styles["metric__value"]}
                style={{ color: getDifficultyColor(challenge.difficulty) }}
              >
                {getDifficultyText(challenge.difficulty)}
              </div>
              <div className={styles["metric__label"]}>Difficulty</div>
            </div>
            <div className={styles["metric"]}>
              <div
                className={styles["metric__value"]}
                style={{ color: "#9C27B0" }}
              >
                1,567
              </div>
              <div className={styles["metric__label"]}>Visitors</div>
            </div>
            <div className={styles["metric"]}>
              <div
                className={styles["metric__value"]}
                style={{
                  background: "linear-gradient(45deg, #9C27B0, #E91E63)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                +200 XP
              </div>
              <div className={styles["metric__label"]}>Reward</div>
            </div>
          </div>

          <div className={styles["modal__participants"]}>
            <div className={styles["participants-avatars"]}>
              <div className={styles["avatar"]}>
                <img src="/default-avatar-1.jpg" alt="Participant 1" />
              </div>
              <div className={styles["avatar"]}>
                <img src="/default-avatar-2.jpg" alt="Participant 2" />
              </div>
              <div className={styles["avatar"]}>
                <img src="/default-avatar-3.jpg" alt="Participant 3" />
              </div>
            </div>
            <div className={styles["participants-text"]}>
              1,086 traveler join are participating
            </div>
          </div>

          <div className={styles["modal__actions"]}>
            <button className={styles["action-button"]} onClick={onClose}>
              Cancel
            </button>
            <button className={styles["action-button"]} onClick={onViewDetail}>
              View Detail
            </button>
            <button
              className={`${styles["action-button"]} ${styles["action-button--primary"]}`}
              onClick={onStartChallenge}
            >
              Start Challenge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeDetailModal;
