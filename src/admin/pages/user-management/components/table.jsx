import React from "react";
import styles from "../user-management.module.scss";
import { editBig, eyeIcon, trashIcon } from "@/constants/SVG";
import { userTableList } from "@/constants/modul";
import classNames from "classnames";

const Table = () => {
  return (
    <div className={styles["table__wrapper"]}>
      <table className={styles["table"]}>
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Plan</th>
            <th>Location</th>
            <th>Activity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {userTableList.map((item, index) => {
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
        <div className={styles["tableUser"]}>
          <div className={styles["tableUser__avatar"]}>{itemData.abbreviation}</div>
          <div className={styles["tableUser__text"]}>
            <h6>{itemData.name}</h6>
            <p>ID: {itemData.userId}</p>
            <p className={styles["sm"]}>{itemData.checkIns} check-ins</p>
          </div>
        </div>
      </td>
      <td>{itemData.email}</td>
      <td>
        <div
          className={classNames(styles["table__status"], styles[itemData.plan])}
        >
          {itemData.plan}
        </div>
      </td>
      <td>{itemData.location}</td>
      <td>
        <div className={styles["table__activity"]}>
          <h6>Last: {itemData.time}</h6>
          <p>{itemData.challenges} challenges completed</p>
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
