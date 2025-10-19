import React from "react";
import styles from "../challenge-detail.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import Slider from "react-slick";
import { useNavigate, useParams } from "react-router-dom";
import { useChallenges } from "../../../../hooks/useChallenges";
import { Challenge } from "../../../../types";
interface RelatedItemProps {
  challenge: Challenge;
}

const RelatedItem: React.FC<RelatedItemProps> = ({ challenge }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/app/challenge-detail/${challenge.id}`);
  };

  return (
    <div
      className={styles["relatedItem"]}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <div className={styles["relatedItem__image"]}>
        {challenge.image ? (
          <img src={challenge.image} alt={challenge.title} />
        ) : (
          <div
            style={{
              width: "100%",
              height: "150px",
              backgroundColor: "#f0f0f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#666",
            }}
          >
            No Image
          </div>
        )}
      </div>
      <div className={styles["relatedItem__content"]}>
        <h6>{challenge.title}</h6>
      </div>
    </div>
  );
};
const RelatedChallenges = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { challenges } = useChallenges();

  // Get related challenges (exclude current challenge)
  const relatedChallenges = challenges
    .filter((challenge) => challenge.id !== parseInt(id || "0"))
    .slice(0, 6); // Show max 6 related challenges

  const settings = {
    dots: false,
    infinite: false,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    speed: 600,
    responsive: [
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  if (relatedChallenges.length === 0) {
    return null; // Don't show related challenges if none available
  }

  return (
    <div className={styles["related"]}>
      <div className={styles["related__title"]}>
        <h4>Related Challenges</h4>
      </div>
      <div className={styles["related__wrapper"]}>
        <Slider {...settings} className={styles["related__slider"]}>
          {relatedChallenges.map((challenge) => {
            return <RelatedItem challenge={challenge} key={challenge.id} />;
          })}
        </Slider>
      </div>
      <div className={styles["related__foot"]}>
        <CustomButton
          title="Browse More"
          styleType="uniqDark"
          onClick={() => navigate("/app/explore-challenges")}
        />
      </div>
    </div>
  );
};

export default RelatedChallenges;
