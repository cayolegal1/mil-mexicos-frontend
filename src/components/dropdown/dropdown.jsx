import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import styles from "./dropdown.module.scss";
const Dropdown = ({ active, setActive, children, btnInner, size }) => {
  const wrapper = useRef(null);

  useEffect(() => {
    const windowClick = (e) => {
      if (wrapper.current && !wrapper.current.contains(e.target)) {
        setActive(false);
      }
    };

    if (active) {
      window.addEventListener("click", windowClick);
    } else {
      window.removeEventListener("click", windowClick);
    }

    return () => window.removeEventListener("click", windowClick);
  }, [active]);
  return (
    <div
      ref={wrapper}
      className={classNames(styles["dropdown"], {
        [styles.active]: active,
      })}
    >
      <div
        className={classNames(styles["dropdown__btn"], {
          [styles.comment]: size === "comment",
        })}
        onClick={() => setActive(!active)}
      >
        {btnInner}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            exit={{ opacity: 0, y: 10 }}
            className={classNames(styles["dropdown__options"], {
              [styles.med]: size === "med",
            })}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export { Dropdown };
