import { useState } from "react";
import styles from "../../assets/css/regestir.module.css";
import { signupUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { validatePassword, validateEmail, validateAdminEmail, mapApiError } from "../../utils/authValidation";
import PasswordField from "../common/PasswordField";

export default function ParentForm({ onBack }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    password: "", confirmPassword: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.password || !form.confirmPassword) {
      addToast("يرجى ملء جميع الحقول المطلوبة.", "warning");
      return;
    }

    const adminErr = validateAdminEmail(form.email);
    if (adminErr) { addToast(adminErr, "warning"); return; }

    const emailErr = validateEmail(form.email);
    if (emailErr) { addToast(emailErr, "warning"); return; }

    const passErr = validatePassword(form.password);
    if (passErr) { addToast(passErr, "warning"); return; }

    if (form.password !== form.confirmPassword) {
      addToast("كلمات المرور غير متطابقة.", "warning");
      return;
    }

    setLoading(true);
    try {
      const fullName = `${form.firstName} ${form.lastName}`.trim();
      const data = await signupUser(form.email, form.password, "Parent", {
        name: fullName,
      });
      const redirectTo = login({
        ...data,
        role: "parent",
        name: fullName,
        email: form.email,
      });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      addToast(mapApiError(err), "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form register-form" onSubmit={handleSubmit} noValidate>
      <div className={styles["form-header"]}>
        <button type="button" className={styles["back-btn"]} onClick={onBack}>
          <i className="fas fa-arrow-right"></i>
        </button>
        <h3><i className="fas fa-users"></i> تسجيل ولي أمر</h3>
      </div>

      <div className={styles["form-row"]}>
        <div className={styles["form-group"]}>
          <label>الاسم الأول</label>
          <input name="firstName" value={form.firstName} onChange={handleChange} required />
        </div>
        <div className={styles["form-group"]}>
          <label>الاسم الأخير</label>
          <input name="lastName" value={form.lastName} onChange={handleChange} required />
        </div>
      </div>

      <div className={styles["form-group"]}>
        <label>البريد الإلكتروني</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" />
      </div>

      <div className={styles["form-group"]}>
        <label>رقم الهاتف</label>
        <input type="tel" name="phone" value={form.phone} onChange={handleChange} required />
      </div>

      <PasswordField
        label="كلمة المرور"
        name="password"
        value={form.password}
        onChange={handleChange}
        className={styles["form-group"]}
      />

      <PasswordField
        label="تأكيد كلمة المرور"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        className={styles["form-group"]}
      />

      <label className={styles["checkbox-container"]}>
        <input type="checkbox" required />
        <span>أوافق على الشروط والأحكام</span>
      </label>

      <button type="submit" className={styles["btn-submit"]} disabled={loading}>
        {loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
      </button>
    </form>
  );
}
