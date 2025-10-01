import React from "react";
import styles from "../challenge-detail.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { relatedChallengesList } from "@/constants/modul";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
const RelatedItem = ({ itemData }) => {
  return (
    <div className={styles["relatedItem"]}>
      <div className={styles["relatedItem__image"]}>
        <img src={itemData.image} alt="image" />
      </div>
      <div className={styles["relatedItem__content"]}>
        <h6>{itemData.title}</h6>
      </div>
    </div>
  );
};
const RelatedChallenges = () => {
  const navigate = useNavigate();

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
  return (
    <div className={styles["related"]}>
      <div className={styles["related__title"]}>
        <h4>Related Challenges</h4>
      </div>
      <div className={styles["related__wrapper"]}>
        <Slider {...settings} className={styles["related__slider"]}>
          {relatedChallengesList.map((item, index) => {
            return <RelatedItem itemData={item} key={index} />;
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
