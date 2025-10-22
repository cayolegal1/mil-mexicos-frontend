import React from "react";
import { useLikes } from "../../hooks/useSocial";
import styles from "./like-button.module.scss";

interface LikeButtonProps {
  checkinId: number;
  onLikeChange?: (hasLiked: boolean, newCount: number) => void;
  className?: string;
}

const LikeButton: React.FC<LikeButtonProps> = ({
  checkinId,
  onLikeChange,
  className,
}) => {
  const { likesCount, hasLiked, loading, toggleLike } = useLikes(checkinId);

  const handleClick = async () => {
    await toggleLike();
    if (onLikeChange) {
      onLikeChange(!hasLiked, hasLiked ? likesCount - 1 : likesCount + 1);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={className || styles["like-button"]}
      data-liked={hasLiked}
    >
      <span className={styles["like-icon"]}>{hasLiked ? "❤️" : "🤍"}</span>
      <span className={styles["like-count"]}>{likesCount}</span>
    </button>
  );
};

export default LikeButton;
