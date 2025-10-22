import React from "react";
import { useFollowButton } from "../../hooks/useSocial";
import styles from "./follow-button.module.scss";

interface FollowButtonProps {
  userId: number;
  onFollowChange?: (isFollowing: boolean) => void;
  className?: string;
}

const FollowButton: React.FC<FollowButtonProps> = ({
  userId,
  onFollowChange,
  className,
}) => {
  const { isFollowing, loading, toggle } = useFollowButton(userId);

  const handleClick = async () => {
    await toggle();
    if (onFollowChange) {
      onFollowChange(!isFollowing);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={className || styles["follow-button"]}
      data-following={isFollowing}
    >
      {loading ? "..." : isFollowing ? "Following" : "Follow"}
    </button>
  );
};

export default FollowButton;
