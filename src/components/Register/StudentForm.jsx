import { useState } from "react";
import styles from "../../assets/css/regestir.module.css";
import { signupUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function StudentForm({ onBack, onSubmit }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("كلمات المرور غير متطابقة");
      return;
    }

    setLoading(true);

    try {
      const data = await signupUser(
        form.email,
        form.password,
        "Student"
      );

      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);

      navigate("/");

    } catch (error) {
      alert(error?.detail || "فشل إنشاء الحساب");
      console.log("FULL ERROR:", error.response?.data);
    } finally {
      setLoading(false);
    }

    // إذا بدك تحافظ على onSubmit الخارجي
    if (onSubmit) onSubmit(e);
  }

  return (
    <form className="auth-form register-form" onSubmit={handleSubmit}>

      {/* Header */}
      <div className={styles["form-header"]}>
        <button type="button" className={styles["back-btn"]} onClick={onBack}>
          <i className="fas fa-arrow-left"></i>
        </button>

        <h3>
          <i className="fas fa-user-graduate"></i> تسجيل طالب
        </h3>
      </div>

      {/* Names */}
      <div className={styles["form-row"]}>
        <div className={styles["form-group"]}>
          <label>الاسم الأول</label>
          <input type="text" placeholder="أدخل الاسم الأول" required />
        </div>

        <div className={styles["form-group"]}>
          <label>الاسم الأخير</label>
          <input type="text" placeholder="أدخل الاسم الأخير" required />
        </div>
      </div>

      {/* Email */}
      <div className={styles["form-group"]}>
        <label>البريد الإلكتروني</label>
        <input
          type="email"
          name="email"
          placeholder="example@email.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      {/* Birth + Grade */}
      <div className={styles["form-row"]}>
        <div className={styles["form-group"]}>
          <label>تاريخ الميلاد</label>
          <input type="date" required />
        </div>

        <div className={styles["form-group"]}>
          <label>المرحلة الدراسية</label>
          <select required>
            <option value="">اختر المرحلة</option>
            <option value="primary">الابتدائية</option>
            <option value="middle">الإعدادية</option>
            <option value="secondary">الثانوية</option>
            <option value="university">الجامعة</option>
          </select>
        </div>
      </div>

      {/* Interests */}
      <div className={styles["form-group"]}>
        <label>المجالات المفضلة</label>

        <div className={styles["interests-tags"]}>
          {["البرمجة", "التصميم", "اللغات", "العلوم", "الرياضيات", "الفنون"].map(
            (item) => (
              <label key={item} className={styles["tag-checkbox"]}>
                <input type="checkbox" />
                <span>{item}</span>
              </label>
            )
          )}
        </div>
      </div>

      {/* Password */}
      <div className={styles["form-group"]}>
        <label>كلمة المرور</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles["form-group"]}>
        <label>تأكيد كلمة المرور</label>
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
      </div>

      {/* Terms */}
      <label className={styles["checkbox-container"]}>
        <input type="checkbox" name="terms" required />
        <span>أوافق على الشروط والأحكام</span>
      </label>

      {/* Submit */}
      <button type="submit" className={styles["btn-submit"]} disabled={loading}>
        {loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
      </button>

    </form>
  );
}