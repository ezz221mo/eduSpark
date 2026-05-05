import { useState } from "react";
import PasswordInput from "./PasswordInput";
import SocialLogin from "./SocialLogin";
import styles from "../../assets/css/sign.module.css";
import { loginUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    remember: false
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await loginUser(form.username, form.password);

      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);

      navigate("/");

    } catch (error) {
      alert(error?.detail || "فشل تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles["auth-form"]} onSubmit={handleSubmit}>

      {/* Username */}
      <div className={styles["form-group"]}>
        <label>
          <i className="fas fa-user"></i> اسم المستخدم
        </label>

        <input
          type="text"
          name="username"
          placeholder="username"
          value={form.username}
          onChange={handleChange}
          required
        />
      </div>

      {/* Password */}
      <PasswordInput
        value={form.password}
        onChange={handleChange}
      />

      {/* Options */}
      <div className={styles["form-options"]}>
        <label className={styles["checkbox-container"]}>
          <input
            type="checkbox"
            name="remember"
            checked={form.remember}
            onChange={handleChange}
          />
          <span className={styles["checkmark"]}></span>
          تذكّرني
        </label>

        <a href="/ForgotPassword" className={styles["forgot-password"]}>
          نسيت كلمة المرور؟
        </a>
      </div>

      {/* Submit */}
      <button
        className={styles["btn-submit"]}
        type="submit"
        disabled={loading}
      >
        {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
      </button>

      <div className={styles["divider"]}>
        <span>أو</span>
      </div>

      <SocialLogin />

      <p className={styles["switch-form"]}>
        ليس لديك حساب؟ <a href="/Register">سجّل الآن</a>
      </p>

    </form>
  );
}