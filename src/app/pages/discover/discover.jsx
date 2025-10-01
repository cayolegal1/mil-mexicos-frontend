import React from "react";
import styles from "./discover.module.scss";
import { filterIcon, lightIcon, searchBig, starIcon } from "@/constants/SVG";
import { discoverList } from "@/constants/modul";
import { CustomButton } from "@/components/custom-button/custom-button";

const Discover = () => {
  return (
    <div className={styles["discover"]}>
      <div className={styles["search"]}>
        {searchBig}
        <input
          type="search"
          placeholder="Search by name, username, or city..."
        />
      </div>
      <div className={styles["discoverTabs"]}>
        <button type="button" className={styles["active"]}>
          {filterIcon}
          Filters
        </button>
        <button type="button">Featured</button>
        <button type="button">🏛️ Ancient Wonders</button>
        <button type="button">🏖️ Coastal Paradise</button>
        <button type="button">🏔️ Mountain Explorer</button>
      </div>
      <div className={styles["discover__col"]}>
        {discoverList.map((item, index) => {
          return <Card itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};
const Card = ({ itemData }) => {
  return (
    <div className={styles["card"]}>
      <div className={styles["cardTop"]}>
        <div className={styles["cardTop__main"]}>
          <div className={styles["cardProfile"]}>
            <div className={styles["cardProfile__avatar"]}>
              <img src={itemData.avatar} alt="avatar" />
              <span></span>
            </div>
            <div className={styles["cardProfile__name"]}>
              <h6>{itemData.name}</h6>
              <div className={styles["cardProfile__row"]}>
                {itemData.pro && (
                  <div className={styles["cardProfile__pro"]}>
                    <span>PRO</span>
                  </div>
                )}
                <p> {itemData.location}</p>
              </div>
            </div>
          </div>
          <div className={styles["cardTop__row"]}>
            <div className={styles["cardTop__info"]}>
              <div className={styles["cardTop__col"]}>
                <h6>{itemData.distance}</h6>
                <p>Distance</p>
              </div>
              <div className={styles["cardTop__col"]}>
                <h6>{itemData.challenges}</h6>
                <p>Challenges</p>
              </div>
              <div className={styles["cardTop__col"]}>
                <h6>
                  {starIcon} {itemData.places}
                </h6>
                <p>Place Visited</p>
              </div>
              <div className={styles["cardTop__col"]}>
                <h6>{itemData.xp}</h6>
                <p>XP</p>
              </div>
            </div>
            <div className={styles["cardTop__tags"]}>
              <div className={styles["cardTop__tag"]}>{itemData.tag}</div>
              <button type="button">+1</button>
            </div>
          </div>
        </div>
        <div className={styles["cardTop__buttons"]}>
          <CustomButton
            title="Follow"
            styleType="uniq"
            onClick={() => {}}
          />
          <CustomButton
            title="Messsage"
            styleType="uniqDark"
            icon={lightIcon}
            iconPos={"left"}
            onClick={() => {}}
          />
        </div>
      </div>
      <div className={styles["card__row"]}>
        {itemData.list.map((listItem) => {
          return (
            <div className={styles["cardImage"]} key={listItem.id}>
              <div className={styles["cardImage__inner"]}>
                <img src={listItem.image} alt="image" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Discover;
