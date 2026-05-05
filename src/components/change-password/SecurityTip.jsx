import styles from "../../assets/css/change-password.module.css"

export default function SecurityTip() {
  return (
    <div className={styles["security-tip"]}>
      <i className="fas fa-shield-alt"></i>
        <p>لا تشارك كلمة مرورك مع أي أحد. EVOLVE لن تطلب منك كلمة مرورك أبداً عبر البريد أو المحادثة.</p>
    </div>
  );
}