import { useState } from "react";
import PasswordInput from "./PasswordInput";
import SocialLogin from "./SocialLogin";
import styles from "../../assets/css/sign.module.css";
import { loginUser } from "../../services/authService";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const DEMO_USERS = [
  { role: "student", label: "طالب", icon: "🎓", name: "طالب تجريبي" },
  { role: "parent",  label: "ولي أمر", icon: "👪", name: "ولي أمر تجريبي" },
  { role: "teacher", label: "معلم", icon: "👨‍🏫", name: "معلم تجريبي" },
  { role: "admin",   label: "مسؤول", icon: "🛡️", name: "مسؤول تجريبي" },
];

export default function LoginForm() {
  const [form, setForm] = useState({ username: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await loginUser(form.username, form.password);
      const role = data.role || "student";
      const redirectTo = login({ ...data, role, name: data.name || form.username });
      navigate(from || redirectTo, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || "فشل تسجيل الدخول. تحقق من بياناتك.");
    } finally {
      setLoading(false);
    }
  }

  function handleDemoLogin(demoUser) {
    const redirectTo = login({
      access_token: "demo_token_" + demoUser.role,
      role: demoUser.role,
      name: demoUser.name,
      email: demoUser.role + "@demo.zed",
      isDemo: true,
    });
    navigate(from || redirectTo, { replace: true });
  }

  return (
    <form className={styles["auth-form"]} onSubmit={handleSubmit}>
      <div className={styles["form-group"]}>
        <label><i className="fas fa-user"></i> اسم المستخدم</label>
        <input
          type="text"
          name="username"
          placeholder="username"
          value={form.username}
          onChange={handleChange}
          required
        />
      </div>

      <PasswordInput value={form.password} onChange={handleChange} />

      {error && (
        <div style={{
          background: "#fee2e2",
          border: "1px solid #fca5a5",
          color: "#dc2626",
          padding: "10px 14px",
          borderRadius: 10,
          fontSize: 13,
          fontWeight: 600,
        }}>
          ⚠️ {error}
        </div>
      )}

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
        <a href="/ForgotPassword" className={styles["forgot-password"]}>نسيت كلمة المرور؟</a>
      </div>

      <button className={styles["btn-submit"]} type="submit" disabled={loading}>
        {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
      </button>

      <div className={styles["divider"]}><span>أو جرّب حساباً تجريبياً</span></div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
        {DEMO_USERS.map((u) => (
          <button
            key={u.role}
            type="button"
            onClick={() => handleDemoLogin(u)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              padding: "9px 12px",
              background: "#f3f4f6",
              border: "1px solid #e5e7eb",
              borderRadius: 10,
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
              color: "#374151",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#eef3ee"; e.currentTarget.style.borderColor = "#89b084"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#f3f4f6"; e.currentTarget.style.borderColor = "#e5e7eb"; }}
          >
            <span>{u.icon}</span> {u.label}
          </button>
        ))}
      </div>

      <div className={styles["divider"]}><span>أو</span></div>

      <SocialLogin />

      <p className={styles["switch-form"]}>
        ليس لديك حساب؟ <a href="/register">سجّل الآن</a>
      </p>
    </form>
  );
}
