import React, { useState } from "react";
import styles from "./filter-preferences.module.scss";
import { closeBig } from "@/constants/SVG";
import { CustomButton } from "../custom-button/custom-button";

const FilterPreferences = ({ setModal }) => {
  const [challenges, setChallenges] = useState([
    "🏛️ Ancient Wonders",
    "🏖️ Coastal Paradise",
    "🏔️ Mountain Explorer",
  ]);

  const [states, setStates] = useState([
    "All State",
    "Quintana-roo",
    "Yucatan",
    "Oaxaca",
    "Whimsical Owlswas",
  ]);

  const [activeLocation, setActiveLocation] = useState("Within 200km");

  const removeChallenge = (item) => {
    setChallenges((prev) => prev.filter((c) => c !== item));
  };

  const removeState = (item) => {
    setStates((prev) => prev.filter((s) => s !== item));
  };

  return (
    <div className={styles["filter"]}>
      <div className={styles["filter__close"]} onClick={() => setModal(null)}>
        {closeBig}
      </div>
      <div className={styles["filter__inner"]}>
        <div className={styles["filter__title"]}>
          <h5>Filter preferences</h5>
          <p>
            we will use a combination of your profile data and the preferences
            below to find the best challenge for you.
          </p>
        </div>

        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Challenges</h6>
          </div>
          <div className={styles["content__body"]}>
            <div className={styles["content__row"]}>
              {challenges.map((challenge) => (
                <div key={challenge} className={styles["content__tag"]}>
                  {challenge}{" "}
                  <button
                    type="button"
                    onClick={() => removeChallenge(challenge)}
                  >
                    {closeBig}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>State</h6>
          </div>
          <div className={styles["content__body"]}>
            <div className={styles["content__row"]}>
              {states.map((state) => (
                <div key={state} className={styles["content__tag"]}>
                  {state}{" "}
                  <button type="button" onClick={() => removeState(state)}>
                    {closeBig}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Location</h6>
          </div>
          <div className={styles["content__location"]}>
            <button
              type="button"
              className={activeLocation === "All" ? styles["active"] : ""}
              onClick={() => setActiveLocation("All")}
            >
              All
            </button>
            <button
              type="button"
              className={
                activeLocation === "Within 50km" ? styles["active"] : ""
              }
              onClick={() => setActiveLocation("Within 50km")}
            >
              Within 50km
            </button>
            <button
              type="button"
              className={
                activeLocation === "Within 100km" ? styles["active"] : ""
              }
              onClick={() => setActiveLocation("Within 100km")}
            >
              Within 100km
            </button>
            <button
              type="button"
              className={
                activeLocation === "Within 200km" ? styles["active"] : ""
              }
              onClick={() => setActiveLocation("Within 200km")}
            >
              Within 200km
            </button>
          </div>
        </div>

        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Additional preferences</h6>
          </div>
          <div className={styles["content__message"]}>
            <textarea
              rows={3}
              placeholder="Share any other context that will help we find the best challenge with you. I.e., 
travel you're focused on, keywords to look out for, etc."
            ></textarea>
          </div>
        </div>
      </div>

      <div className={styles["filter__foot"]}>
        <button
          type="button"
          className={styles["filter__cancel"]}
          onClick={() => setModal(null)}
        >
          Cancel
        </button>
        <CustomButton
          title={"Update preferences"}
          styleType={"uniqDark"}
          onClick={() => setModal(null)}
        />
      </div>
    </div>
  );
};

export default FilterPreferences;
