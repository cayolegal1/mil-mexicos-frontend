import React from "react";
import styles from "../user-management.module.scss";
import { filterIcon, searchIcon } from "@/constants/SVG";
import CustomSelect from "@/components/custom-select/custom-select";
import { CustomButton } from "@/components/custom-button/custom-button";
import { plansList, statusList } from "@/constants/modul";

const Filter = () => {
  return (
    <div className={styles["filter"]}>
      <div className={styles["filter__col"]}>
        <h6>Search Users</h6>
        <div className={styles["search"]}>
          {searchIcon}
          <input type="search" placeholder="Search by name, email..." />
        </div>
      </div>
      <div className={styles["filter__col"]}>
        <h6>Plan Type</h6>
        <CustomSelect
          list={plansList}
          selected={plansList[0]}
          styleType="rounded"
          onChange={() => {}}
        />
      </div>
      <div className={styles["filter__col"]}>
        <h6>Status</h6>
        <CustomSelect
          list={statusList}
          selected={statusList[0]}
          styleType="rounded"
          onChange={() => {}}
        />
      </div>
      <div className={styles["filter__col"]}>
        <CustomButton
          title="Clear Filters"
          styleType="secondary"
          icon={filterIcon}
          iconPos={"left"}
          onClick={() => {}}
        />
      </div>
    </div>
  );
};

export default Filter;
