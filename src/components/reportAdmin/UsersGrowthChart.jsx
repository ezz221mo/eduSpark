import styles from "../../assets/css/ReportsPage.module.css"
const data = [
  { month: "أكتوبر", value: 45, color: "#a5b4fc" },
  { month: "نوفمبر", value: 60, color: "#a5b4fc" },
  { month: "ديسمبر", value: 50, color: "#a5b4fc" },
  { month: "يناير", value: 78, color: "#a5b4fc" },
  { month: "فبراير", value: 85, color: "#a5b4fc" },
  { month: "مارس", value: 130, color: "var(--info)" },
];

export default function UsersGrowthChart() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>نمو المستخدمين</span>
      </div>

      <div className={styles["card-body"]}>
        <div className={styles["chart-bars-tall"]}>
          {data.map((item, index) => (
            <div className={styles["bar-group"]} key={index}>
              <div
                className={styles["bar"]}
                style={{
                  background: item.color,
                  height: `${item.value}px`
                }}
              ></div>

              <div className={styles["bar-label"]}>
                {item.month}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}