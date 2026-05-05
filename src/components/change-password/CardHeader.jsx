import styles from "../../assets/css/change-password.module.css"
export default function CardHeader() {
  return (
    <div className={styles["card-header"]}>
      <div className={styles["lock-icon-wrap"]}>
        <i className="fas fa-lock"></i>
      </div>
      <h1>تغيير كلمة المرور</h1>
      <p>حافظ على أمان حسابك بكلمة مرور قوية</p>
    </div>
  );
}