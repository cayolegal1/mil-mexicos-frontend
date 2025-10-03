import React from "react";
import styles from "../auth.module.scss";
import { FormField } from "../../components/form-field/form-field";
import { CustomButton } from "../../components/custom-button/custom-button";
import { Link, useNavigate } from "react-router-dom";
import google from "@/assets/images/auth/google.svg";
import classNames from "classnames";

const SignIn = () => {
  const navigate = useNavigate();
  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3>Welcome back to Mil Mexicos 👋</h3>
        <button type="button">
          <span>
            <img src={google} alt="google" />
          </span>
          Continue with Google
        </button>
      </div>
      <div className={styles["form__line"]}>
        <p>or</p>
      </div>
      <div className={styles["form__col"]}>
        <div className={classNames(styles["form__input"], styles["big"])}>
          <FormField
            type="email"
            defaultValue={"redesign.alfa@gmail.com"}
            placeholder={"Email"}
          />
        </div>
      </div>
      <div className={styles["form__foot"]}>
        <CustomButton
          title="Log in"
          styleType="solid"
          onClick={() => navigate("/app/dashboard")}
        />
        <p>
          New to MilMexicos? <Link to="/auth/sign-up">Sign up</Link>
        </p>
      </div>
    </form>
  );
};

export default SignIn;
