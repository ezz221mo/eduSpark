import styles from "../../assets/css/change-password.module.css"

export default function PasswordStrength({ password, strength }) {
  return (
    <div className={styles["strength-section"]}>
      <div className={styles["strength-label"]}>
        <span>قوة كلمة المرور</span>
        <span className={styles["strength-text"]} id="strengthText">{strength.label}</span>
      </div>

      <div className={styles["strength-bars"]}>
        {[1,2,3,4].map((i) => (
          <div key={i} className={`${styles["strength-bar"]} ${i <= strength.score ? strength.class : ""}`} />
        ))}
      </div>
    </div>
  );
}