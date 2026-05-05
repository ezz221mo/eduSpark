import styles from "../../assets/css/courses-admin.module.css";

const statsData = [
  {icon:'📚', label:'إجمالي الدورات', value:184, bg:'#eff6ff'},
  {icon:'✅', label:'منشورة', value:142, bg:'#D1FAE5'},
  {icon:'⏳', label:'مسودة', value:28, bg:'#FEF3C7'},
  {icon:'⚠️', label:'معلّقة', value:14, bg:'#FEE2E2'},
];

const StatsMini = () => (
  <div className={styles["stats-mini"]}>
    {statsData.map((s, i) => (
      <div className={styles["sm-card"]} key={i}>
        <div className={styles["sm-icon"]} style={{background:s.bg}}>{s.icon}</div>
        <div>
          <div className={styles["sm-val"]}>{s.value}</div>
          <div className={styles["sm-lbl"]}>{s.label}</div>
        </div>
      </div>
    ))}
  </div>
);

export default StatsMini;