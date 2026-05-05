import styles from "../../../assets/css/dashboard.module.css"
export default function BadgeCard({ badge, locked = false }) {
  return (
    <div className={`badge-card ${badge.color} ${locked ? "locked" : ""}`}>
      
      {locked && <i className="fas fa-lock lock-icon"></i>}

      <span className={styles["badge-emoji"]}>{badge.icon}</span>

      <div className={styles["badge-name"]}>{badge.name}</div>

      <div className={styles["badge-desc"]}>{badge.description}</div>

      {!locked && badge.date && (
        <div className={styles["badge-date"]}>
          تحقق: {badge.date}
        </div>
      )}
    </div>
  );
}