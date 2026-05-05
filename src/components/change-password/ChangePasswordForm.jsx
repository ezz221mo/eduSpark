import { useState } from "react";
import axios from "axios";

import PasswordField from "./PasswordField";
import PasswordStrength from "./PasswordStrength";
import SecurityTip from "./SecurityTip";
import Requirements from "./Requirements";

import { usePasswordValidation } from "../../hooks/usePasswordValidation";
import styles from "../../assets/css/change-password.module.css";

export default function ChangePasswordForm({ onSuccess }) {
  const [form, setForm] = useState({
    current: "",
    newPass: "",
    confirm: ""
  });

  const [loading, setLoading] = useState(false);

  const checks = {
    length: form.newPass.length >= 8,
    upper: /[A-Z]/.test(form.newPass),
    lower: /[a-z]/.test(form.newPass),
    number: /[0-9]/.test(form.newPass),
    special: /[@$!%*?&]/.test(form.newPass)
  };

  const { errors, strength, validateForm } = usePasswordValidation(form);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    if (form.newPass !== form.confirm) {
      alert("كلمتا المرور غير متطابقتين");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("access_token");

      const res = await axios.post(
        "https://evolve.techcrafter.dev/api/v1/auth/change-password",
        {
          old_password: form.current.trim(),
          new_password: form.newPass.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("SUCCESS:", res.data);

      onSuccess(); // عرض Success UI

    } catch (error) {
      console.log("ERROR:", error.response?.data);
      alert(error.response?.data?.detail || "فشل تغيير كلمة المرور");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <SecurityTip />

      <PasswordField
        name="current"
        label="كلمة المرور الحالية"
        value={form.current}
        onChange={(v) => setForm({ ...form, current: v })}
        error={errors.current}
      />

      <PasswordField
        name="newPass"
        label="كلمة المرور الجديدة"
        value={form.newPass}
        onChange={(v) => setForm({ ...form, newPass: v })}
        error={errors.newPass}
      />

      <PasswordStrength password={form.newPass} strength={strength} />

      <Requirements checks={checks} />

      <PasswordField
        name="confirm"
        label="تأكيد كلمة المرور"
        value={form.confirm}
        onChange={(v) => setForm({ ...form, confirm: v })}
        error={errors.confirm}
      />

      <button
        type="submit"
        className={styles["submit-btn"]}
        disabled={loading}
      >
        {loading ? "جاري التحديث..." : "تحديث كلمة المرور"}
      </button>

      <div className={styles["divider"]}></div>

      <div className={styles["back-link"]}>
        <a href="#">
          <i className="fas fa-arrow-right"></i> الرجوع لإعدادات الحساب
        </a>
      </div>
    </form>
  );
}