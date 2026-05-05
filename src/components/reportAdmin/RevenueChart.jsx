import styles from "../../assets/css/ReportsPage.module.css"

const data = [
  { month: "أكتوبر", value: 31 },
  { month: "نوفمبر", value: 36 },
  { month: "ديسمبر", value: 29 },
  { month: "يناير", value: 39 },
  { month: "فبراير", value: 44 },
  { month: "مارس", value: 48 },
];

export default function RevenueChart() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>الإيرادات الشهرية</span>
        <a href="#" className={styles["card-link"]}>تصدير</a>
      </div>

      <div className={styles["card-body"]}>
        <div className={styles["chart-bars-tall"]}>
          {data.map((item, i) => (
            <div className={styles["bar-group"]} key={i}>
              <div
                className={styles["bar"]}
                style={{
                  height: `${item.value * 3}px`,
                  background:
                    i === data.length - 1 ? "var(--primary)" : "#c6dbc4",
                }}
              />

              <div className={styles["bar-val"]}>${item.value}K</div>
              <div className={styles["bar-label"]}>{item.month}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}