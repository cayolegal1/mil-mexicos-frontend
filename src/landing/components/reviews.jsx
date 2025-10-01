import { reviewsList } from "@/constants/modul";
import React from "react";
import styles from "../landing.module.scss";
import Slider from "react-slick";
import wave from "@/assets/images/hero/wave.webp";

const Reviews = () => {
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <section className={styles["reviews"]}>
      <div className={styles["reviews__bg"]}>
        <img src={wave} alt="wave" />
      </div>
      <div className="auto__container">
        <div className={styles["reviews__inner"]}>
          <div className={styles["reviews__inner-title"]}>
            <h2>What Explorers Say</h2>
            <p className="big">Real stories from our travel community</p>
          </div>
          <Slider {...settings} className={styles["reviews__inner-slider"]}>
            {reviewsList.map((item, index) => {
              return <ReviewsItem itemData={item} key={index} />;
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};
const ReviewsItem = ({ itemData }) => {
  return (
    <div className={styles["reviewsItem"]}>
      <div className={styles["reviewsItem__profile"]}>
        <div className={styles["reviewsItem__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["reviewsItem__name"]}>
          <h5>{itemData.name}</h5>
          <p>
            {itemData.job} {itemData.badges && <>• {itemData.badges} badges</>}{" "}
          </p>
        </div>
      </div>
      <div className={styles["reviewsItem__text"]}>
        <p>{itemData.text}</p>
      </div>
    </div>
  );
};
export default Reviews;
