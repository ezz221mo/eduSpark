import styles from  "../../assets/css/TeacherDashboard.module.css"
import StatCard from "./StatCard";

const stats = [
  { label: "إجمالي الطلاب", value: 128, icon: "👥" },
  { label: "درجات معلّقة", value: 12, icon: "📋" },
  { label: "متوسط الحضور", value: "94%", icon: "🕐" },
];

export default function StatsRow() {
  return (
    <div className={styles["stats-row"]}>
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}