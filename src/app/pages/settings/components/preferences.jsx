import React, { useState } from "react";
import styles from "../settings.module.scss";
import { emailPrefList } from "@/constants/modul";
import { checkIcon } from "@/constants/SVG";

const PrefItem = ({ itemData, checked, onChange }) => {
  return (
    <label className={styles["check"]}>
      <div className={styles["check__box"]}>
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span>{checkIcon}</span>
      </div>
      <div className={styles["check__content"]}>
        <h6>{itemData.title}</h6>
        <p>{itemData.text}</p>
      </div>
    </label>
  );
};

const Preferences = () => {
  const [prefs, setPrefs] = useState(
    emailPrefList.map((item) => item.checked || false)
  );
  const [unsubscribe, setUnsubscribe] = useState(false);
  const [changed, setChanged] = useState(false);

  const handlePrefChange = (index) => {
    const updatedPrefs = [...prefs];
    updatedPrefs[index] = !updatedPrefs[index];

    if (unsubscribe) setUnsubscribe(false);

    setPrefs(updatedPrefs);
    setChanged(true);
  };

  const handleUnsubscribeChange = () => {
    const newValue = !unsubscribe;
    setUnsubscribe(newValue);

    if (newValue) {
      setPrefs(prefs.map(() => false));
    }

    setChanged(true);
  };

  return (
    <div className={styles["pref"]}>
      <div className={styles["pref__title"]}>
        <h4>Email Preferences</h4>
      </div>

      <div className={styles["pref__row"]}>
        {emailPrefList.map((item, index) => (
          <PrefItem
            key={index}
            itemData={item}
            checked={prefs[index]}
            onChange={() => handlePrefChange(index)}
          />
        ))}
      </div>

      <div className={styles["pref__foot"]}>
        <p>Or check here to turn off all emails:</p>
        <label className={styles["check"]}>
          <div className={styles["check__box"]}>
            <input
              type="checkbox"
              checked={unsubscribe}
              onChange={handleUnsubscribeChange}
            />
            <span>{checkIcon}</span>
          </div>
          <div className={styles["check__content"]}>
            <h6>Unsubscribe from all emails</h6>
          </div>
        </label>
        <button
          type="button"
          disabled={!changed}
          onClick={() => {
            setChanged(false);
          }}
        >
          Update Email Preferences
        </button>
      </div>
    </div>
  );
};

export default Preferences;
