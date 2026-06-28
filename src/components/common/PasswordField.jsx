import { useState } from "react";
import signStyles from "../../assets/css/sign.module.css";

export default function PasswordField({ label, name, value, onChange, placeholder = "••••••••", className = "" }) {
  const [show, setShow] = useState(false);

  return (
    <div className={className}>
      {label && <label>{label}</label>}
      <div className={signStyles["password-input"]}>
        <input
          type={show ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={name === "confirmPassword" ? "new-password" : "new-password"}
          required
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className={signStyles["toggle-password"]}
          aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        >
          <i className={`fas ${show ? "fa-eye-slash" : "fa-eye"}`}></i>
        </button>
      </div>
    </div>
  );
}
