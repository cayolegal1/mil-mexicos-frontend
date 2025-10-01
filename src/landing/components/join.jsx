import React from "react";
import styles from "../landing.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";

const Join = () => {
  return (
    <section className={styles["join"]}>
      <div className="auto__container">
        <div className={styles["join__inner"]}>
          <div className={styles["join__inner-title"]}>
            <p className="ex">Get Ready!</p>
            <h2 className="big">
              Ready to Start Your <br />
              <span>Mexican Adventure</span>{" "}
            </h2>
          </div>
          <div className={styles["join__inner-content"]}>
            <div className={styles["join__inner-buttons"]}>
              <CustomButton
                title="Create Free Account"
                styleType="primary"
                onClick={() => {}}
              />
              <CustomButton
                title="Browse All Challenges"
                styleType="secondary"
                onClick={() => {}}
              />
            </div>
            <p>No credit card required • Start exploring immediately</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Join;
