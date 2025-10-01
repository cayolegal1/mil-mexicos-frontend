import React from "react";
import styles from "../challenge-management.module.scss";
import { editBig, eyeIcon, trashIcon } from "@/constants/SVG";
import { challengeTableList } from "@/constants/modul";
import classNames from "classnames";

const Table = () => {
  return (
    <div className={styles["table__wrapper"]}>
      <table className={styles["table"]}>
        <thead>
          <tr>
            <th>Challenge</th>
            <th>Category</th>
            <th>Locations</th>
            <th>Participants</th>
            <th>Completion</th>
            <th>Status</th>
            <th>Access</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {challengeTableList.map((item, index) => {
            return <TableRow itemData={item} key={index} />;
          })}
        </tbody>
      </table>
    </div>
  );
};
const TableRow = ({ itemData }) => {
  return (
    <tr>
      <td>
        <div className={styles["tableChallenge"]}>
          <div className={styles["tableChallenge__title"]}>
            <h6>{itemData.title}</h6>
            <p>{itemData.text}</p>
          </div>
          <div className={styles["tableChallenge__row"]}>
            <div
              className={classNames(
                styles["table__difficulty"],
                styles[itemData.difficulty]
              )}
            >
              {itemData.difficulty}
            </div>
            <p>Created: {itemData.date}</p>
          </div>
        </div>
      </td>
      <td>{itemData.category}</td>
      <td>{itemData.locations} locations</td>
      <td>{itemData.participants}</td>
      <td>
        <div className={styles["progress"]}>
          <div className={styles["progress__bar"]}>
            <span style={{ width: `${itemData.completion}%` }}></span>
          </div>
          <p>{itemData.completion}%</p>
        </div>
      </td>
      <td>
        <div
          className={classNames(
            styles["table__status"],
            styles[itemData.status]
          )}
        >
          {itemData.status}
        </div>
      </td>
      <td>
        <div
          className={classNames(
            styles["table__access"],
            styles[itemData.access]
          )}
        >
          {itemData.access}
        </div>
      </td>
      <td>
        <div className={styles["table__actions"]}>
          <button type="button">{eyeIcon}</button>
          <button type="button">{editBig}</button>
          <button type="button">{trashIcon}</button>
        </div>
      </td>
    </tr>
  );
};
export default Table;
