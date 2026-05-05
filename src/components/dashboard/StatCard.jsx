import styles from "../../assets/css/admin.module.css";

export default function StatCard({ label, value, icon, delta, type }) {
  // تحديد ألوان حسب النوع
  const deltaColor = {
    positive: "#28a745",
    negative: "#dc3545",
    neutral: "#6c757d"
  }[type] || "#6c757d";

  return (
    <div className={styles["stat-card"]}>
      <div className={styles["stat-header"]}>
        <div>
          <div className={styles["stat-label"]}>{label}</div>
          <div className={styles["stat-value"]}>{value}</div>
        </div>
        <div
          className={["stat-icon"]}
          style={{ background: "#eef3ee", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {icon}
        </div>
      </div>

      <div className={["stat-delta"]} style={{ color: deltaColor }}>
        {delta}
      </div>
    </div>
  );
}