import React from "react";
import styles from "../landing.module.scss";
import wave from "@/assets/images/hero/wave.webp";
import shapes from "@/assets/images/hero/shapes.webp";
import { CustomButton } from "../../components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";
import VideoText from "./video-text";
const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className={styles["hero"]}>
   
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <div className={styles["hero__inner-content"]}>
            <p className="ex">It's ime to explore</p>
            <VideoText />

            <div className={styles["hero__inner-buttons"]}>
              <CustomButton
                title="Get Started"
                styleType="primary"
                onClick={() => navigate("/auth/")}
              />
              <CustomButton
                title="View Challange"
                styleType="secondary"
                onClick={() => {}}
              />
            </div>
          </div>
          <div className={styles["hero__inner-image"]}>
            <img src={shapes} alt="shapes" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
