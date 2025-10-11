import React from "react";
import styles from "../landing.module.scss";
import video from "@/assets/images/video.mp4";

const VideoText = () => {
  return (
    <div className={styles["video-text-container"]}>
      <h1>
        <div className={styles["video-row"]}>
          Towns.
          <div className={styles["video-text"]}>
            <video
              className={styles["bg-video"]}
              src={video}
              autoPlay
              loop
              muted
              playsInline
            ></video>
            <svg className="banner">
              <mask id="mask">
                <rect fill="white" width="100%" height="100%"></rect>
                <text
                  id="gtheading"
                  dominantBaseline="central"
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                >
                  Scenic roads.
                </text>
              </mask>
              <rect
                fill="#e8f2fc"
                width="100%"
                height="100%"
                id="mask-bg"
              ></rect>
            </svg>
          </div>
        </div>
        Local food. Real culture. <br />
        All across Mexico.
      </h1>
    </div>
  );
};

export default VideoText;
