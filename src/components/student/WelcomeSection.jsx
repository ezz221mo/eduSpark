import styles from "../../assets/css/student-style.module.css"

export default function WelcomeSection({ user }) {
  return (
    <div className={styles["welcome-section"]}>
      <h1 className={styles["greeting"]}>
        Hey,{" "}
        <span className={styles["greeting-name"]}>
          {user.name}! <span className={styles["wave"]}>👋</span>
        </span>
      </h1>

      <p className={styles["greeting-subtitle"]}>
        Ready to learn something new today?
      </p>

      <div className={styles["level-badge"]}>
        <div className={styles["level-icon"]}>🏆</div>

        <div className={styles["level-info"]}>
          <h4>LEVEL {user.level}</h4>

          <div className={styles["progress-bar"]}>
            <div
              className={styles["progress-fill"]}
              style={{ width: `${user.progress || 60}%` }}
            />
          </div>

          <span style={{ fontSize: "0.9rem", color: "var(--text-light)" }}>
            {user.xp} XP
          </span>
        </div>
      </div>
    </div>
  );
}