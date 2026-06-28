import { useState } from "react";
import styles from "../../assets/css/regestir.module.css";
import { signupUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function TeacherForm({ onBack }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    specialization: "", experience: "", education: "", bio: "",
    password: "", confirmPassword: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { setError("كلمات المرور غير متطابقة"); return; }
    setLoading(true);
    setError("");
    try {
      const data = await signupUser(form.email, form.password, "Teacher");
      const redirectTo = login({
        ...data,
        role: "teacher",
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
      });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.detail || "فشل إنشاء الحساب");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form register-form" onSubmit={handleSubmit}>
      <div className={styles["form-header"]}>
        <button type="button" className={styles["back-btn"]} onClick={onBack}>
          <i className="fas fa-arrow-right"></i>
        </button>
        <h3><i className="fas fa-chalkboard-teacher"></i> تسجيل معلم</h3>
      </div>

      {error && (
        <div style={{ background: "#fee2e2", border: "1px solid #fca5a5", color: "#dc2626", padding: "10px 14px", borderRadius: 10, fontSize: 13, fontWeight: 600, marginBottom: 12 }}>
          ⚠️ {error}
        </div>
      )}

      <div className={styles["form-row"]}>
        <div className={styles["form-group"]}>
          <label>الاسم الأول</label>
          <input name="firstName" onChange={handleChange} required />
        </div>
        <div className={styles["form-group"]}>
          <label>الاسم الأخير</label>
          <input name="lastName" onChange={handleChange} required />
        </div>
      </div>

      <div className={styles["form-group"]}>
        <label>البريد الإلكتروني</label>
        <input type="email" name="email" onChange={handleChange} required />
      </div>

      <div className={styles["form-group"]}>
        <label>رقم الهاتف</label>
        <input type="tel" name="phone" onChange={handleChange} required />
      </div>

      <div className={styles["form-group"]}>
        <label>التخصص</label>
        <select name="specialization" onChange={handleChange} required>
          <option value="">اختر التخصص</option>
          <option value="programming">البرمجة</option>
          <option value="design">التصميم</option>
          <option value="science">العلوم</option>
          <option value="math">الرياضيات</option>
          <option value="languages">اللغات</option>
        </select>
      </div>

      <div className={styles["form-row"]}>
        <div className={styles["form-group"]}>
          <label>سنوات الخبرة</label>
          <select name="experience" onChange={handleChange} required>
            <option value="">اختر</option>
            <option value="0-2">0-2 سنوات</option>
            <option value="2-5">2-5 سنوات</option>
            <option value="5-10">5-10 سنوات</option>
            <option value="10+">+10 سنوات</option>
          </select>
        </div>
        <div className={styles["form-group"]}>
          <label>المؤهل العلمي</label>
          <select name="education" onChange={handleChange} required>
            <option value="">اختر</option>
            <option value="bachelor">بكالوريوس</option>
            <option value="master">ماجستير</option>
            <option value="phd">دكتوراه</option>
          </select>
        </div>
      </div>

      <div className={styles["form-group"]}>
        <label>نبذة عنك</label>
        <textarea name="bio" onChange={handleChange} rows={3} required />
      </div>

      <div className={styles["form-group"]}>
        <label>كلمة المرور</label>
        <input type="password" name="password" onChange={handleChange} required />
      </div>
      <div className={styles["form-group"]}>
        <label>تأكيد كلمة المرور</label>
        <input type="password" name="confirmPassword" onChange={handleChange} required />
      </div>

      <button type="submit" className={styles["btn-submit"]} disabled={loading}>
        {loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
      </button>
    </form>
  );
}
