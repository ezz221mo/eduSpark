import { usePasswordVisibility } from "../../hooks/usePasswordVisibility";
import styles from "../../assets/css/change-password.module.css"

export default function PasswordField({ label, value, onChange, error, name }) {
  const { isVisible, toggleVisibility } = usePasswordVisibility();

  return (
    <div className={styles["form-group"]}>
      <label htmlFor="currentPassword" >{label}</label>

      <div className={styles["input-wrapper"]} >
        <i className={"fas fa-key input-icon"}></i>
        <input
          type={isVisible(name) ? "text" : "password"}
          id="currentPassword"
          className={`${styles["form-input"]} ${error ? "error" : ""}`}
          placeholder="أدخل كلمة مرورك الحالية"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

        <button
          type="button"
          className={styles["toggle-password"]}
          onClick={() => toggleVisibility(name)}
        >
          <i className={`fas ${isVisible(name) ? "fa-eye-slash" : "fa-eye"}`}></i>
        </button>
      </div>

      {error && <div className={`${styles["field-msg"]} ${styles["error"]}`}>{error}</div>}
    </div>
  );
}