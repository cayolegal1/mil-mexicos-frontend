import React from "react";
import styles from "./share.module.scss";
import {
  closeIcon,
  facebook,
  instagram,
  shareIcon,
  tiktok,
} from "@/constants/SVG";
import avatar from "@/assets/images/app/avatars/4.webp";
import image from "@/assets/images/app/challenges/11.webp";
import type { ShareProps } from "@/types";

interface ShareComponentProps extends ShareProps {
  setModal: (modal: string | null) => void;
}

const Share: React.FC<ShareComponentProps> = ({ setModal }) => {
  return (
    <div className={styles["share"]}>
      <div className={styles["share__close"]} onClick={() => setModal(null)}>
        {closeIcon}
      </div>
      <div className={styles["share__icon"]}>{shareIcon}</div>
      <div className={styles["share__title"]}>
        <h4>Share Your Adventure</h4>
        <p>Share your check-in at Chichen Itza with your friends</p>
      </div>
      <div className={styles["content"]}>
        <div className={styles["contentProfile"]}>
          <div className={styles["contentProfile__avatar"]}>
            <img src={avatar} alt="avatar" />
          </div>
          <div className={styles["contentProfile__name"]}>
            <h6>You</h6>
            <p>Just now</p>
          </div>
        </div>
        <div className={styles["contentImage"]}>
          <img src={image} alt="image" />
        </div>
        <div className={styles["content__text"]}>
          <p>
            Just checked in at Chichen Itza, Yucatan! 🇲🇽 #MilMexicos <br />
            #Travel #ChichenItza
          </p>
        </div>
      </div>
      <div className={styles["shareSocial"]}>
        <h6>Share on:</h6>
        <div className={styles["shareSocial__row"]}>
          <a href="#">
            <span>
              {facebook}
              <b>Facebook</b>
            </span>
          </a>
          <a href="#">
            <span>
              {instagram}
              <b>Instagram</b>
            </span>
          </a>
          <a href="#">
            <span>
              {tiktok}
              <b>TikTok</b>
            </span>
          </a>
        </div>
      </div>
      <div className={styles["share__foot"]}>
        <p>
          Sharing helps grow the MilMexicos community and inspires others to
          explore Mexico!
        </p>
      </div>
    </div>
  );
};

export default Share;
