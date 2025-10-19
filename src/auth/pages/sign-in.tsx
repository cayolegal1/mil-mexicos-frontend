import React, { useState } from "react";
import styles from "../auth.module.scss";
import { FormField } from "../../components/form-field/form-field";
import { CustomButton } from "../../components/custom-button/custom-button";
import { Link, useNavigate, useLocation } from "react-router-dom";
import google from "@/assets/images/auth/google.svg";
import classNames from "classnames";
import { useAuth } from "../../contexts/AuthContext";

const SignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, googleAuth } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname || "/app/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(formData.email, formData.password);
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = () => {
    googleAuth();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <form className={styles["form"]} onSubmit={handleSubmit}>
      <div className={styles["form__title"]}>
        <h3>Welcome back to Mil Mexicos 👋</h3>
        <button type="button" onClick={handleGoogleAuth}>
          <span>
            <img src={google} alt="google" />
          </span>
          Continue with Google
        </button>
      </div>
      <div className={styles["form__line"]}>
        <p>or</p>
      </div>
      {error && (
        <div
          style={{ color: "red", marginBottom: "1rem", textAlign: "center" }}
        >
          {error}
        </div>
      )}
      <div className={styles["form__col"]}>
        <div className={classNames(styles["form__input"], styles["big"])}>
          <FormField
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            placeholder={"Email"}
            required
            error={false}
            errorText=""
            defaultValue=""
            disabled={false}
            icon={null}
            label=""
          />
        </div>
        <div className={classNames(styles["form__input"], styles["big"])}>
          <FormField
            type="password"
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            placeholder={"Password"}
            required
            error={false}
            errorText=""
            defaultValue=""
            disabled={false}
            icon={null}
            label=""
          />
        </div>
      </div>
      <div className={styles["form__foot"]}>
        <CustomButton
          title={loading ? "Logging in..." : "Log in"}
          styleType="solid"
          type="submit"
          disabled={loading}
        />
        <p>
          New to MilMexicos? <Link to="/auth/sign-up">Sign up</Link>
        </p>
      </div>
    </form>
  );
};

export default SignIn;
