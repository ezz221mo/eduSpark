import { Link } from "react-router-dom";
import styles from "../../../assets/css/admin.module.css";

const BarChart = () => {
  const bars = [
    { label: "أكتوبر", height: 50, type: "info" },
    { label: "نوفمبر", height: 68, type: "info" },
    { label: "ديسمبر", height: 55, type: "info" },
    { label: "يناير", height: 80, type: "info" },
    { label: "فبراير", height: 72, type: "info" },
    { label: "مارس", height: 110, type: "active" },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>نمو المستخدمين والإيرادات</span>
        <Link to="/Reports" className={styles["card-link"]}>التقرير الكامل</Link>
      </div>
      <div className={styles["card-body"]}>
        <div className={styles["chart-bars"]} id="chartBars">
          {bars.map((bar, index) => (
            <div className={styles["bar-group"]} key={index}>
              <div
                className={`${styles["bar"]} ${bar.type}`}
                style={{ height: `${bar.height}px` }}
              ></div>
              <span className={styles["bar-label"]}>{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BarChart;