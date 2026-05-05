import styles from "../../assets/css/sign.module.css"
import LoginForm from "./LoginForm";
export default function AuthCard() {
  return (
    <div className={styles["auth-card"]}>

      <div className={styles["auth-header"]}>
        <div className={styles["logo-section"]}>
            </div>
        <h2>مرحباً بعودتك!</h2>
        <p>سجّل دخولك للوصول إلى منصة التعلم الذكي</p>
      </div>

      <LoginForm />

    </div>
  );
}