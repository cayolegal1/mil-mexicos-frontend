import React from "react";
import styles from "./challenges.module.scss";
import CompletedChallenges from "@/components/completed-challenges/completed-challenges";
import CustomSelect from "@/components/custom-select/custom-select";
import { CustomButton } from "@/components/custom-button/custom-button";
import { challengeDateList } from "@/constants/modul";
import { arrowRight } from "@/constants/SVG";
import bg from "@/assets/images/app/blur.webp";
import List from "./components/list";
import { useChallenges } from "../../../hooks/useChallenges";
import { useNavigate } from "react-router-dom";

const Challenges = () => {
  const { challenges, loading } = useChallenges();
  const navigate = useNavigate();

  const handleExploreChallenges = () => {
    navigate("/app/explore-challenges");
  };

  return (
    <div className={styles["challenges"]}>
      <div className={styles["challenges__date"]}>
        <CustomSelect
          list={challengeDateList}
          selected={challengeDateList[0]}
          styleType="rounded"
          onChange={() => {}}
        />
      </div>
      <div className={styles["challengesTop"]}>
        <div className={styles["challengesTop__bg"]}>
          <img src={bg} alt="bg" />
        </div>
        <div className={styles["challengesTop__text"]}>
          <h5>My Challenges</h5>
          <p>Track your progress across all Mexican adventures</p>
        </div>
        <CustomButton
          title="Explore New Challenges"
          styleType="uniq"
          icon={arrowRight}
          iconPos={"right"}
          onClick={handleExploreChallenges}
        />
      </div>
      <CompletedChallenges />
      <List challenges={challenges} loading={loading} />
    </div>
  );
};

export default Challenges;
