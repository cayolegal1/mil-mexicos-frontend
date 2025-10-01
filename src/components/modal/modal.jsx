import { motion } from "framer-motion";
import ReactDom from "react-dom";
import styles from "./modal.module.scss";
import classNames from "classnames";

const Modal = ({ size, setModal, children }) => {
  const closeFunc = (e) => {
    if (e.currentTarget === e.target) setModal(null);
  };
  const portalTarget = document.getElementById("popups");
  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null;
  }
  return ReactDom.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={classNames(styles["modal"], {
        [styles.sm]: size === "sm",
        [styles.big]: size === "big",
      })}
      onClick={closeFunc}
    >
      <motion.div
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ opacity: 0, x: 0 }}
        className={styles["modal__inner"]}
      >
        {children ?? "No content available"}
      </motion.div>
    </motion.div>,
    portalTarget
  );
};
export { Modal };
