import styles from "../../assets/css/teacherAdmin.module.css"
export default function StatsMini({ stats }) {
  return (
    <div className={styles["stats-mini"]}>
      {stats.map((s, i) => (
        <div className={styles["sm-card"]} key={i}>
          <div className={styles["sm-icon"]} style={{ background: s.bg }}>
            {s.icon}
          </div>

          <div>
            <div className={styles["sm-val"]}>{s.value}</div>
            <div className={styles["sm-lbl"]}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}