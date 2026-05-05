import { useState } from "react";
import AuthHeader from "./AuthHeader";
import IconCircle from "./IconCircle";
import styles from "../../assets/css/forget.module.css"

const VerifyCode = ({ onVerify, onResend }) => {
  const [code, setCode] = useState("");

  const handleVerify = () => {
    onVerify(code);
  };

  return (
    <div className={styles["success-state"]}>
      <IconCircle icon="fa-envelope-open-text" />

      <AuthHeader
        title="تحقق من الكود"
        text="من فضلك أدخل الكود المكون من 6 أرقام المرسل لبريدك الإلكتروني."
      />

      {/* حقل إدخال الكود */}
      <input
        type="text"
        maxLength="6"
        placeholder="------"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="code-input"
      />

      <button
        className={styles["btn-submit"]}
        onClick={handleVerify}
      >
        تحقق وتابع
      </button>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={onResend}
          className={styles["back-link"]}
        >
          <i className="fas fa-redo"></i>
          إعادة إرسال البريد
        </button>
      </div>
    </div>
  );
};

export default VerifyCode;