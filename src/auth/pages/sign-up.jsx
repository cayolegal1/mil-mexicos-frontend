import React from "react";
import styles from "../auth.module.scss";
import { FormField } from "../../components/form-field/form-field";
import { Link, useNavigate } from "react-router-dom";
import { CustomButton } from "../../components/custom-button/custom-button";
import google from "@/assets/images/auth/google.svg";
import classNames from "classnames";

const SignUp = () => {
  const navigate = useNavigate();

  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3>Create your account</h3>
        <button type="button">
          <span>
            <img src={google} alt="google" />
          </span>
          Continue with Google
        </button>
      </div>
      <div className={classNames(styles["form__line"], styles["sm"])}>
        <p>Or sign up with</p>
      </div>
      <div className={styles["form__col"]}>
        <div className={styles["form__input"]}>
          <FormField type="text" defaultValue={"Alfa"} />
        </div>
        <div className={styles["form__input"]}>
          <FormField type="text" defaultValue={"Design"} />
        </div>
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
          title="Continue"
          styleType="solid"
          onClick={() => navigate("/auth/code")}
        />
        <p className="sm">
          Already using MilMexicos? <Link to="/auth/">Sign in</Link>
        </p>
      </div>
    </form>
  );
};

export default SignUp;
