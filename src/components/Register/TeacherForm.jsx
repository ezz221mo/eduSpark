import { useState } from "react";
import styles from "../../assets/css/regestir.module.css";
import { signupUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function TeacherForm({ onBack, onSubmit }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    education: "",
    bio: "",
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
        "Teacher"
      );

      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);

      navigate("/");

    } catch (error) {
      console.log("FULL ERROR:", error.response?.data);
      alert(error?.detail || "فشل إنشاء الحساب");
    } finally {
      setLoading(false);
    }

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
          <i className="fas fa-chalkboard-teacher"></i> تسجيل معلم
        </h3>
      </div>

      {/* Name */}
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

      {/* Email */}
      <div className={styles["form-group"]}>
        <label>البريد الإلكتروني</label>
        <input
          type="email"
          name="email"
          onChange={handleChange}
          required
        />
      </div>

      {/* Phone */}
      <div className={styles["form-group"]}>
        <label>رقم الهاتف</label>
        <input
          type="tel"
          name="phone"
          onChange={handleChange}
          required
        />
      </div>

      {/* Specialization */}
      <div className={styles["form-group"]}>
        <label>التخصص</label>
        <select name="specialization" onChange={handleChange} required>
          <option value="">اختر التخصص</option>
          <option value="programming">البرمجة</option>
          <option value="design">التصميم</option>
          <option value="science">العلوم</option>
        </select>
      </div>

      {/* Experience */}
      <div className={styles["form-group"]}>
        <label>سنوات الخبرة</label>
        <select name="experience" onChange={handleChange} required>
          <option value="">اختر الخبرة</option>
          <option value="0-2">0-2</option>
          <option value="2-5">2-5</option>
          <option value="5-10">5-10</option>
        </select>
      </div>

      {/* Education */}
      <div className={styles["form-group"]}>
        <label>المؤهل العلمي</label>
        <select name="education" onChange={handleChange} required>
          <option value="">اختر المؤهل</option>
          <option value="bachelor">بكالوريوس</option>
          <option value="master">ماجستير</option>
        </select>
      </div>

      {/* Bio */}
      <div className={styles["form-group"]}>
        <label>نبذة</label>
        <textarea
          name="bio"
          onChange={handleChange}
          rows={4}
          required
        />
      </div>

      {/* Password */}
      <div className={styles["form-group"]}>
        <label>كلمة المرور</label>
        <input
          type="password"
          name="password"
          onChange={handleChange}
          required
        />
      </div>

      {/* Confirm */}
      <div className={styles["form-group"]}>
        <label>تأكيد كلمة المرور</label>
        <input
          type="password"
          name="confirmPassword"
          onChange={handleChange}
          required
        />
      </div>

      {/* Submit */}
      <button type="submit" className={styles["btn-submit"]} disabled={loading}>
        {loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
      </button>

    </form>
  );
}