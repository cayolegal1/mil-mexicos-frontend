import React from "react";
import styles from "../landing.module.scss";
import { challangesList } from "../../constants/modul";
import { CustomButton } from "@/components/custom-button/custom-button";
import Slider from "react-slick";
import wave from "@/assets/images/hero/wave.webp";

const Challanges = () => {
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    speed:600,
    // speed: 6000,
    // autoplaySpeed: 0,
    // pauseOnHover: true,
    // pauseOnFocus: true,
    // cssEase: "linear",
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
    <section className={styles["challanges"]}>
      <div className={styles["challanges__bg"]}>
        <img src={wave} alt="wave" />
      </div>
      <div className="auto__container">
        <div className={styles["challanges__inner"]}>
          <div className={styles["challanges__inner-title"]}>
            <h2>Featured Challenges</h2>
            <p className="big">Popular adventures curated by our community</p>
          </div>
          <Slider {...settings} className={styles["challanges__inner-slider"]}>
            {challangesList.map((item, index) => {
              return <ChallangesItem itemData={item} key={index} />;
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};
const ChallangesItem = ({ itemData }) => {
  return (
    <div className={styles["challangesItem"]}>
      <div className={styles["challangesItem__image"]}>
        <img src={itemData.image} alt="image" />
      </div>
      <div className={styles["challangesItem__content"]}>
        <div className={styles["challangesItem__title"]}>
          <h3>{itemData.title}</h3>
          <div className={styles["challangesItem__tag"]}>
            {itemData.pins} pins
          </div>
        </div>
        <p>{itemData.text}</p>
        <CustomButton
          title="View Challange"
          styleType="secondary"
          onClick={() => {
            itemData.link;
          }}
        />
      </div>
    </div>
  );
};
export default Challanges;
