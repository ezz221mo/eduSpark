import { useState } from "react";
import AuthHeader from "./AuthHeader";
import IconCircle from "./IconCircle";
import styles from "../../assets/css/forget.module.css";

const ForgotForm = ({ onSubmit }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    onSubmit(email);
  };

  return (
    <div>
      <IconCircle icon="fas fa-lock-open" />

      <AuthHeader
        title="نسيت كلمة المرور؟"
        text="لا تقلق! أدخل بريدك الإلكتروني وهنبعتلك رابط لإعادة تعيين كلمة المرور."
      />

      <form onSubmit={handleSubmit} id="forgotPasswordForm">
        <div className={styles["form-group"]}>
          <label htmlFor="email">البريد الإلكتروني</label>

          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            id="email"
          />
        </div>

        <button
          type="submit"
          className={styles["btn-submit"]}
        >
          إرسال رابط الاستعادة
        </button>
      </form>

      <a href="/login" className={styles["back-link"]}>
        <i className="fas fa-chevron-right" style={{ fontSize: "12px" }}></i>
        الرجوع لتسجيل الدخول
      </a>
    </div>
  );
};

export default ForgotForm;