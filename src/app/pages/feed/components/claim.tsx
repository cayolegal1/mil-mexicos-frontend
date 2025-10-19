import React from "react";
import styles from "../feed.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import image from "@/assets/images/app/claim.webp";
import { useNavigate } from "react-router-dom";

const Claim = () => {
  const navigate = useNavigate();

  const handleJoinChallenge = () => {
    // Navigate to challenges page
    navigate("/app/challenges");
  };

  return (
    <div className={styles["claim"]}>
      <div className={styles["claim__image"]}>
        <img src={image} alt="image" />
      </div>
      <div className={styles["claim__title"]}>
        <h4>Claim your spot</h4>
        <p>
          We are rolling out access to small groups at a time as we refine the
          experience.
        </p>
      </div>
      <div className={styles["tablo"]}>
        <h4>55,555</h4>
        <p>PEOPLE ON THE Challenge </p>
      </div>
      <div className={styles["claim__foot"]}>
        <CustomButton
          title="Join the Challenge"
          styleType="uniqDark"
          onClick={handleJoinChallenge}
        />
      </div>
    </div>
  );
};

export default Claim;
