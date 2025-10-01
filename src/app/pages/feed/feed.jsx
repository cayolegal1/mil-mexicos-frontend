import React from "react";
import styles from "./feed.module.scss";
import Join from "./components/join";
import FeedCol from "./components/feedCol";
import Challenge from "./components/challenge";

const Feed = () => {
  return (
    <div className={styles["feed"]}>
      <FeedCol />
      <Challenge />
      <Join />
    </div>
  );
};

export default Feed;
