import React from "react";
import styles from "./explore-challenges.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useChallenges } from "../../../hooks/useChallenges";
import { useNavigate } from "react-router-dom";
import { Challenge } from "../../../types";
interface ExploreItemProps {
  challenge: Challenge;
}

const ExploreItem: React.FC<ExploreItemProps> = ({ challenge }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/app/challenge-detail/${challenge.id}`);
  };

  return (
    <div className={styles["exploreItem"]} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className={styles["exploreItem__image"]}>
        {challenge.image ? (
          <img src={challenge.image} alt={challenge.title} />
        ) : (
          <div style={{ 
            width: '100%', 
            height: '150px', 
            backgroundColor: '#f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666'
          }}>
            No Image
          </div>
        )}
      </div>
      <div className={styles["exploreItem__content"]}>
        <h6>{challenge.title}</h6>
        <p>{challenge.category}</p>
      </div>
    </div>
  );
};
const ExploreChallenges = () => {
  const { challenges, loading } = useChallenges();
  const navigate = useNavigate();

  const handleCheckIn = () => {
    // TODO: Implement check-in functionality
    console.log('Check-in clicked');
  };

  const handleViewMap = () => {
    navigate('/app/dashboard');
  };

  if (loading) {
    return (
      <div className={styles["explore"]}>
        <div className={styles["exploreHead"]}>
          <div className={styles["exploreHead__title"]}>
            <h4>Explore Challenges</h4>
            <p>Loading challenges...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles["explore"]}>
      <div className={styles["exploreHead"]}>
        <div className={styles["exploreHead__title"]}>
          <h4>Explore Challenges</h4>
          <p>{challenges.length} Challenge Available</p>
        </div>
        <div className={styles["exploreHead__buttons"]}>
          <CustomButton title="Check In" styleType="uniq" onClick={handleCheckIn} />
          <CustomButton
            title="View Map"
            styleType="uniqDark"
            onClick={handleViewMap}
          />
        </div>
      </div>
      <div className={styles["explore__row"]}>
        {challenges.length === 0 ? (
          <div>No challenges available</div>
        ) : (
          challenges.map((challenge) => {
            return <ExploreItem challenge={challenge} key={challenge.id} />;
          })
        )}
      </div>
      <div className={styles["explore__foot"]}>
        <CustomButton
          title="Load More"
          styleType="uniqDark"
          onClick={() => {}}
        />
      </div>
    </div>
  );
};

export default ExploreChallenges;
