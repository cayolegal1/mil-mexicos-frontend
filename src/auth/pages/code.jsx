import React, { useRef } from "react";
import styles from "../auth.module.scss";
import captcha from "@/assets/images/auth/captcha.webp";
import { editIcon } from "@/constants/SVG";
import { useNavigate } from "react-router-dom";

const Code = () => {
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d$/.test(value)) {
      if (index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1].focus();
      }
      navigate("/app/dashboard");
    } else {
      e.target.value = "";
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <form className={styles["form"]}>
      <div className={styles["formInfo"]}>
        <div className={styles["formInfo__title"]}>
          <h3>We emailed you a code</h3>
          <p>Enter the verification code sent to:</p>
        </div>
        <div className={styles["formInfo__row"]}>
          <h6>redesign.alfa@gmail.com </h6> {editIcon}
        </div>
      </div>

      <div className={styles["formCode"]}>
        <div className={styles["formCode__input"]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              placeholder="•"
              ref={(el) => (inputRefs.current[i] = el)}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
            />
          ))}
        </div>

        <div className={styles["formCode__captcha"]}>
          <img src={captcha} alt="captcha" />
        </div>

        <div className={styles["formCode__foot"]}>
          <p>
            Didn't get your code? <button type="button">Send a new code</button>
          </p>
        </div>
      </div>
    </form>
  );
};

export default Code;
