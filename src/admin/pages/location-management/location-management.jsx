import React from "react";
import styles from "./location-management.module.scss";
import Info from "./components/info";
import { LocManagementList } from "@/constants/modul";
import classNames from "classnames";

const LocationManagement = () => {
  return (
    <div className={styles["dash"]}>
      <Info />
      <div className={styles["dash__row"]}>
        {LocManagementList.map((item) => (
          <Content itemData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

const Content = ({ itemData }) => {
  return (
    <div className={styles["content"]}>
      <div className={styles["content__title"]}>
        <h6>{itemData.title}</h6>
      </div>
      {itemData.image ? (
        <div className={styles["content__map"]}>
          <img src={itemData.image} alt="map" />
        </div>
      ) : (
        <div className={styles["content__col"]}>
          {itemData.list.map((listItem) => (
            <div
              className={styles["contentItem"]}
              key={listItem.id}
            >
              <div className={styles["contentItem__title"]}>
                <h6>{listItem.title}</h6>
                <p>
                  {listItem.text}
                </p>
              </div>
              <div
                className={classNames(
                  styles["contentItem__status"],
                  styles[listItem.status]
                )}
              >
                {listItem.status}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationManagement;
