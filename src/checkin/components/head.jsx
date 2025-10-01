import React from "react";
import styles from "../checkin.module.scss";
import logo from "@/assets/images/logomark.ico";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const Head = () => {
      const navigate = useNavigate();
    
  return (
    <div className={styles["head"]}>
      <div className={styles["head__logo"]}>
        <span>
          <img src={logo} alt="logo" />
        </span>
        <p>Start check in</p>
      </div>
      <div className={styles["head__side"]}>
        <CustomButton
          title="Cancel"
          styleType="uniq"
          onClick={() => {navigate("/app/dashboard")}}
        />
        <div className={styles["head__buttons"]}>
          <CustomButton
            title="Save as draft"
            styleType="uniq"
            onClick={() => {}}
          />
          <CustomButton
            title="Submit Check In"
            styleType="uniqDark"
            onClick={() => {}}
            disabled={true}
          />
        </div>
      </div>
    </div>
  );
};

export default Head;
