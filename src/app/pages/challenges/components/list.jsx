import React from "react";
import styles from "../challenges.module.scss";
import {
  challengeCards,
  sortList,
  stateList,
  statusList,
  typeList,
} from "@/constants/modul";
import CustomSelect from "@/components/custom-select/custom-select";
import classNames from "classnames";
import { locationIcon, tickLarge } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
const List = () => {
  return (
    <div className={styles["list"]}>
      <div className={styles["listHead"]}>
        <div className={styles["listHead__title"]}>
          <h4>List Challenge</h4>
        </div>
        <div className={styles["listHead__row"]}>
          <button type="button" className={styles["active"]}>
            <b>All </b> 3
          </button>
          <button type="button">
            <b>Active </b> 0
          </button>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={statusList}
              selected={statusList[0]}
              styleType="rounded"
            />
          </div>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={typeList}
              selected={typeList[0]}
              styleType="rounded"
            />
          </div>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={stateList}
              selected={stateList[0]}
              styleType="rounded"
            />
          </div>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={sortList}
              selected={sortList[0]}
              styleType="rounded"
            />
          </div>
        </div>
      </div>
      <div className={styles["list__row"]}>
        {challengeCards.map((item, index) => {
          return <ChallengeItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};
const ChallengeItem = ({ itemData }) => {
  return (
    <div className={classNames(styles["card"], styles[itemData.status])}>
      <div className={styles["card__inner"]}>
        <div className={styles["card__image"]}>
          <img src={itemData.image} alt="image" />
          <span>
            {tickLarge}
          </span>
        </div>
        <div className={styles["card__top"]}>
          <h5>
            # <b>{itemData.tag}</b>
          </h5>
          <div className={styles["card__location"]}>
            {locationIcon}
            {itemData.location}
          </div>
        </div>
        <div className={styles["card__content"]}>
          <div className={styles["card__title"]}>
            <h4>{itemData.title}</h4>
            <p>{itemData.text}</p>
          </div>
          <div className={styles["card__row"]}>
            <div className={styles["card__col"]}>
              <h6>{itemData.distance}</h6>
              <p>Distance</p>
            </div>
            <div className={styles["card__col"]}>
              <h6>{itemData.difficulty}</h6>
              <p>Difficulty</p>
            </div>
            <div className={styles["card__col"]}>
              <h6>{itemData.visitors}</h6>
              <p>Visitors</p>
            </div>
            <div className={styles["card__col"]}>
              <h6>{itemData.reward}</h6>
              <p>Reward</p>
            </div>
          </div>
          <div className={styles["progress"]}>
            <h6>{itemData.status}</h6>
            <div className={styles["progress__row"]}>
              <div className={styles["progress__bar"]}>
                <span style={{ width: `${itemData.progress}%` }}></span>
              </div>
              <p>{itemData.progress}%</p>
            </div>
          </div>
        </div>
        <div className={styles["card__foot"]}>
          <a href="#" className={styles["card__detail"]}>
            View Detail
          </a>
          <div className={styles["card__button"]}>
            <CustomButton
              title={itemData.buttonText}
              styleType={itemData.buttonType}
              onClick={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default List;
