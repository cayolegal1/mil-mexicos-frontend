import classNames from "classnames";
import styles from "./custom-button.module.scss";

interface CustomButtonProps {
  styleType?: string;
  title?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  iconPos?: "left" | "right";
  icon?: React.ReactNode;
  size?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  styleType,
  title,
  type,
  onClick,
  disabled,
  iconPos,
  icon,
  size,
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.solid]: styleType === "solid",
        [styles.secondary]: styleType === "secondary",
        [styles.uniq]: styleType === "uniq",
        [styles.light]: styleType === "light",
        [styles.uniqDark]: styleType === "uniqDark",
        [styles.new]: styleType === "new",
        [styles.delete]: styleType === "delete",
        [styles.right]: iconPos === "right",
        [styles.sm]: size === "sm",
        [styles.disabled]: disabled,
      })}
      disabled={disabled}
      type={type}
    >
      <span>
        {iconPos === "left" && icon} {title} {iconPos === "right" && icon}
      </span>
    </button>
  );
};

export { CustomButton };
