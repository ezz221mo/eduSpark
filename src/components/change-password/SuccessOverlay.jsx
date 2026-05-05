import styles from"../../assets/css/change-password.module.css"

export default function SuccessOverlay({ onReset }) {
  return (
    <div className={`${styles["success-overlay"]} ${styles["show"]}`} id="successOverlay">
      <div className={styles["success-circle"]}>✓</div>
      <h3>تم تحديث كلمة المرور!</h3>
      <p>تم تغيير كلمة المرور بنجاح<br/>كل شيء جاهز، تابع تعلمك.</p>

      <button className={styles["back-btn"]} onClick={onReset}>
         <i className="fas fa-arrow-right"></i> الرجوع للإعدادات
      </button>
    </div>
  );
}