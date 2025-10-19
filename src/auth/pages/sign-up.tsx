import React, { useState } from "react";
import styles from "../auth.module.scss";
import { FormField } from "../../components/form-field/form-field";
import { Link, useNavigate } from "react-router-dom";
import { CustomButton } from "../../components/custom-button/custom-button";
import google from "@/assets/images/auth/google.svg";
import classNames from "classnames";
import { useAuth } from "../../contexts/AuthContext";

const SignUp = () => {
  const navigate = useNavigate();
  const { register, googleAuth } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await register(formData);
      navigate("/app/dashboard");
    } catch (err: any) {
      setError(err.message || "Registration failed");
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
        <h3>Create your account</h3>
        <button type="button" onClick={handleGoogleAuth}>
          <span>
            <img src={google} alt="google" />
          </span>
          Continue with Google
        </button>
      </div>
      <div className={classNames(styles["form__line"], styles["sm"])}>
        <p>Or sign up with</p>
      </div>
      {error && (
        <div
          style={{ color: "red", marginBottom: "1rem", textAlign: "center" }}
        >
          {error}
        </div>
      )}
      <div className={styles["form__col"]}>
        <div className={styles["form__input"]}>
          <FormField
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            placeholder="Full Name"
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
          title={loading ? "Creating account..." : "Continue"}
          styleType="solid"
          type="submit"
          disabled={loading}
        />
        <p className="sm">
          Already using MilMexicos? <Link to="/auth/">Sign in</Link>
        </p>
      </div>
    </form>
  );
};

export default SignUp;
