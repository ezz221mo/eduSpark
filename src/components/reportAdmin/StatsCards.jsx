import styles from "../../assets/css/ReportsPage.module.css"

const stats = [
  { icon: "👥", label: "مستخدمون جدد", value: "+312" , comp:"▲ 18% مقارنة بفبراير"},
  { icon: "💰", label: "الإيرادات", value: "$48K" ,comp:"▲ 23% مقارنة بفبراير" },
  { icon: "📚", label: "دروس مكتملة", value: "18,540" ,comp:"▲ 9% مقارنة بفبراير"},
  { icon: "⭐", label: "معدل الرضا", value: "94.2%" , comp:"▲ 1.4% مقارنة بفبراير" },
];

export default function StatsCards() {
  return (
    <>
      {/* Stats Row */}
      <div className={styles["stats-row"]}>
        {stats.map((s, i) => (
          <div className={styles["stat-card"]} key={i}>
            <span className={styles["stat-icon"]}>{s.icon}</span>
            <div className={styles["stat-label"]}>{s.label}</div>
            <div className={styles["stat-value"]}>{s.value}</div>
            <div className="stat-delta delta-up">{s.comp}</div>
          </div>
        ))}
      </div>
    </>
  );
}