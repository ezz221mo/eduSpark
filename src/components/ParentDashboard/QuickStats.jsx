const stats = [
  { label: "وقت الدراسة", icon:"clock" ,value: "12.5 ساعة" },
  { label: "السلسلة", icon:"fire" ,value: "7 أيام 🔥" },
  { label: "النقاط المكتسبة ",icon:"star" , value: "340" },
  { label: "المهام المنجزة",icon:"check-circle" , value: "11 / 13" },

];
import styles from "../../assets/css/ParentDashboard.module.css"

const QuickStats = () => {
  return (
    <div className={styles["quick-stats"]}>

      <div className={styles["card-title"]}>
        هذا الأسبوع
      </div>

      {stats.map((s, i) => (
        <div key={i} className={styles["quick-stat-item"]}>
          <div className={styles["qs-label"]}><i className={`fas fa-${s.icon}`}></i> {s.label}</div>
          <div className={styles["qs-value"]}>{s.value}</div>
        </div>
      ))}

    </div>
  );
};

export default QuickStats;