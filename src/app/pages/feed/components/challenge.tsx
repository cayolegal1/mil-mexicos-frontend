import React, { useState } from "react";
import styles from "../feed.module.scss";
import avatar from "@/assets/images/app/avatars/1.webp";
import { CustomButton } from "@/components/custom-button/custom-button";
import Free from "./free";
import Premium from "./premium";
import { useAuth } from "@/contexts/AuthContext";
import { useCheckins } from "../../../../hooks/useCheckins";

const Challenge = () => {
  const { user } = useAuth();
  const { createCheckin } = useCheckins();
  const [activeTab, setActiveTab] = useState("forYou");
  const [postText, setPostText] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  if (!user) {
    return <div>Loading...</div>;
  }

  const challengeType = user.subscriptionTier === "free" ? "free" : "premium";

  const handlePost = async () => {
    if (!postText.trim()) return;

    try {
      setIsPosting(true);
      // Create a simple text-based check-in
      await createCheckin({
        challengeId: null, // No specific challenge
        locationId: null, // No specific location
        notes: postText,
        image: null,
        latitude: null,
        longitude: null,
        transportMode: "walking",
        isPublic: true,
      });

      setPostText("");
      // Show success message or refresh feed
    } catch (error) {
      console.error("Failed to create post:", error);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className={styles["challenge"]}>
      <div className={styles["challenge__head"]}>
        <button
          type="button"
          className={activeTab === "forYou" ? styles["active"] : ""}
          onClick={() => setActiveTab("forYou")}
        >
          <b>For you</b>{" "}
          <span className={styles["soon"]}>
            <strong>Coming Soon</strong>
          </span>
        </button>
        <button
          type="button"
          className={activeTab === "challenge" ? styles["active"] : ""}
          onClick={() => setActiveTab("challenge")}
        >
          <b>Challenge</b> <span className={styles["beta"]}>Beta</span>
        </button>
      </div>
      <div className={styles["challengeTop"]}>
        <div className={styles["challengeTop__content"]}>
          <div className={styles["challengeTop__avatar"]}>
            <img src={user.avatar || avatar} alt="avatar" />
          </div>
          <div className={styles["challengeTop__input"]}>
            <textarea
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder={`What's going on, ${user.name}?`}
              maxLength={500}
              rows={2}
              className={styles["postTextarea"]}
              style={{
                width: "100%",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                padding: "12px",
                fontSize: "16px",
                resize: "none",
                outline: "none",
                backgroundColor: "#fff",
              }}
            />
            <div className={styles["postInput__footer"]}>
              <span className={styles["charCount"]}>{postText.length}/500</span>
            </div>
          </div>
        </div>
        <CustomButton
          title={isPosting ? "Posting..." : "Post"}
          styleType="uniqDark"
          onClick={handlePost}
          disabled={!postText.trim() || isPosting}
        />
      </div>

      <div className={styles["challenge__body"]}>
        {challengeType === "premium" && <Premium />}
        {challengeType === "free" && <Free />}
      </div>
    </div>
  );
};

export default Challenge;
