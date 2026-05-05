import styles from "../../assets/css/TeacherDashboard.module.css"

export default function StatCard({ label, value, icon }) {
  return (
    <div className={styles["stat-card"]}>
      <div className={styles["stat-header"]}>
        <div>
          <div className={styles["stat-label"]}>{label}</div>
          <div className={styles["stat-value"]}>{value}</div>
        </div>
        <div className={styles["stat-icon"]}>{icon}</div>
      </div>
    </div>
  );
}