import styles from "./form-field.module.scss";
import classNames from "classnames";
import { FormFieldProps } from "../../types";

const FormField: React.FC<FormFieldProps> = ({
  error,
  errorText,
  defaultValue,
  value,
  type,
  placeholder,
  onChange,
  disabled,
  icon,
  label,
  required,
  ...props
}) => {
  return (
    <div
      className={classNames(styles["input"], {
        [styles.error]: error,
        [styles.uniq]: icon,
      })}
    >
      {icon && <span className={styles["input__icon"]}>{icon}</span>}
      <input
        disabled={disabled}
        type={type ? type : "text"}
        placeholder={placeholder ? placeholder : ""}
        defaultValue={defaultValue}
        value={value}
        onChange={onChange}
        required={required}
        {...props}
      />
      {error && <p className={styles["error"]}>{errorText}</p>}
    </div>
  );
};

export { FormField };
