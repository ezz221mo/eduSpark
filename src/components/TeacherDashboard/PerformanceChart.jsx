import styles from "../../assets/css/TeacherDashboard.module.css"

const data = [
  { day: "الإثنين", value: 55 },
  { day: "الثلاثاء", value: 70 },
  { day: "الأربعاء", value: 90 },
  { day: "الخميس", value: 65 },
  { day: "الجمعة", value: 80 },
];

export default function PerformanceChart() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>أداء الفصل</span>
        <a href="#" className={styles["card-link"]}>هذا الأسبوع</a>
      </div>

      <div className={styles["chart-body"]}>
        <div className={styles["chart-bars"]}>
          {data.map((item, index) => (
            <div className={styles["bar-group"]} key={item.day}>
              <div
                className={`bar ${item.value >= 85 ? "active" : ""}`}
                style={{ height: `${item.value}px` }}
              />
              <span className={styles["bar-label"]}>{item.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}