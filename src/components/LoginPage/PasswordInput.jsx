import { useState } from "react";
import styles from "../../assets/css/sign.module.css"

export default function PasswordInput({ value, onChange }) {
  const [show, setShow] = useState(false);

  return (
    <div className={styles["form-group"]}>

      <label htmlFor="password"> <i className="fas fa-lock"></i>كلمة المرور</label>

      <div className={styles["password-input"]}>

        <input
          type={show ? "text" : "password"}
          name="password"
          placeholder="••••••••"
          value={value}
          onChange={onChange}
          autoComplete="current-password"
          required
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className={styles["toggle-password"]}
        >
          <i className={`fas ${show ? "fa-eye-slash" : "fa-eye"}`}></i>
        </button>

      </div>

    </div>
  );
}