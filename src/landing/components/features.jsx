import React from "react";
import styles from "../landing.module.scss";
import { featuresList } from "../../constants/modul";
import Slider from "react-slick";

const Features = () => {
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
    <section className={styles["features"]}>
      <div className="auto__container">
        <div className={styles["features__inner"]}>
          <div className={styles["features__inner-title"]}>
            <h2>Why Join MilMexicos?</h2>
            <p className="big">Everything you need for the ultimate Mexican adventure</p>
          </div>
          <Slider {...settings} className={styles["features__inner-slider"]}>
            {featuresList.map((item, index) => {
              return <FeaturesItem itemData={item} key={index} />;
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};
const FeaturesItem = ({ itemData }) => {
  return (
    <div className={styles["featuresItem"]}>
      <div className={styles["featuresItem__image"]}>
        <span>{itemData.icon}</span>
      </div>
      <div className={styles["featuresItem__content"]}>
        <h3>{itemData.title}</h3>
        <p>{itemData.text}</p>
      </div>
    </div>
  );
};
export default Features;
