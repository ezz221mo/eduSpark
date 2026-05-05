import styles from "../../assets/css/ReportsPage.module.css";

const data = [
  { month: "أكتوبر", value: 31 },
  { month: "نوفمبر", value: 36 },
  { month: "ديسمبر", value: 29 },
  { month: "يناير", value: 39 },
  { month: "فبراير", value: 44 },
  { month: "مارس", value: 48 },
];

export default function UsersChart() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>توزيع الإيرادات</span>
      </div>

      <div className={styles["card-body"]}>
        <div className="donut-wrap">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="var(--soft)"
              strokeWidth="16"
            />

            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="16"
              strokeDasharray="120 119"
              strokeDashoffset="0"
              transform="rotate(-90 50 50)"
            />

            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="#6366f1"
              strokeWidth="16"
              strokeDasharray="72 167"
              strokeDashoffset="-120"
              transform="rotate(-90 50 50)"
            />

            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="16"
              strokeDasharray="47 192"
              strokeDashoffset="-192"
              transform="rotate(-90 50 50)"
            />
          </svg>

          <div className={styles["donut-legend"]}>
            <div className={styles["legend-item"]}>
              <div
                className={styles["legend-dot"]}
                style={{ background: "var(--primary)" }}
              ></div>
              <span className={styles["legend-label"]}>اشتراكات</span>
              <span className={styles["legend-val"]}>50%</span>
            </div>

            <div className={styles["legend-item"]}>
              <div
                className={styles["legend-dot"]}
                style={{ background: "#6366f1" }}
              ></div>
              <span className={styles["legend-label"]}>كورسات</span>
              <span className={styles["legend-val"]}>30%</span>
            </div>

            <div className={styles["legend-item"]}>
              <div
                className={styles["legend-dot"]}
                style={{ background: "var(--accent)" }}
              ></div>
              <span className={styles["legend-label"]}>أخرى</span>
              <span className={styles["legend-val"]}>20%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}