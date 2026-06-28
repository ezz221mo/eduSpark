import { useState } from "react";
import styles from "../../assets/css/regestir.module.css";
import { signupUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { validatePassword, validateEmail, mapApiError } from "../../utils/authValidation";
import PasswordField from "../common/PasswordField";

export default function StudentForm({ onBack }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", birthdate: "",
    grade: "", password: "", confirmPassword: "",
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
      const data = await signupUser(form.email, form.password, "Student");
      const redirectTo = login({
        ...data,
        role: "student",
        name: `${form.firstName} ${form.lastName}`.trim(),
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
        <h3><i className="fas fa-user-graduate"></i> تسجيل طالب</h3>
      </div>

      <div className={styles["form-row"]}>
        <div className={styles["form-group"]}>
          <label>الاسم الأول</label>
          <input type="text" name="firstName" placeholder="أدخل الاسم الأول" value={form.firstName} onChange={handleChange} required />
        </div>
        <div className={styles["form-group"]}>
          <label>الاسم الأخير</label>
          <input type="text" name="lastName" placeholder="أدخل الاسم الأخير" value={form.lastName} onChange={handleChange} required />
        </div>
      </div>

      <div className={styles["form-group"]}>
        <label>البريد الإلكتروني</label>
        <input type="email" name="email" placeholder="example@email.com" value={form.email} onChange={handleChange} required />
      </div>

      <div className={styles["form-row"]}>
        <div className={styles["form-group"]}>
          <label>تاريخ الميلاد</label>
          <input type="date" name="birthdate" value={form.birthdate} onChange={handleChange} required />
        </div>
        <div className={styles["form-group"]}>
          <label>المرحلة الدراسية</label>
          <select name="grade" value={form.grade} onChange={handleChange} required>
            <option value="">اختر المرحلة</option>
            <option value="primary">الابتدائية</option>
            <option value="middle">الإعدادية</option>
            <option value="secondary">الثانوية</option>
            <option value="university">الجامعة</option>
          </select>
        </div>
      </div>

      <div className={styles["form-group"]}>
        <label>المجالات المفضلة</label>
        <div className={styles["interests-tags"]}>
          {["البرمجة", "التصميم", "اللغات", "العلوم", "الرياضيات", "الفنون"].map((item) => (
            <label key={item} className={styles["tag-checkbox"]}>
              <input type="checkbox" /> <span>{item}</span>
            </label>
          ))}
        </div>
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
