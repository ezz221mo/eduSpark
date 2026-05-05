import styles from "../../../assets/css/admin.module.css";

const DonutChart = () => {
  const legend = [
    { label: "طلاب", value: "2,214", color: "#6366f1" },
    { label: "معلمون", value: "519", color: "var(--primary)" },
    { label: "إداريون", value: "114", color: "var(--accent)" },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>توزيع المستخدمين</span>
      </div>
      <div className={styles["card-body"]}>
        <div className={styles["donut-wrap"]}>
          <svg className={styles["donut-svg"]} width="90" height="90" viewBox="0 0 90 90">
            <circle
              cx="45"
              cy="45"
              r="35"
              fill="none"
              stroke="var(--soft)"
              strokeWidth="14"
            />
            <circle
              cx="45"
              cy="45"
              r="35"
              fill="none"
              stroke="#6366f1"
              strokeWidth="14"
              strokeDasharray="66 154"
              strokeDashoffset="0"
              transform="rotate(-90 45 45)"
            />
            <circle
              cx="45"
              cy="45"
              r="35"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="14"
              strokeDasharray="110 110"
              strokeDashoffset="-66"
              transform="rotate(-90 45 45)"
            />
            <circle
              cx="45"
              cy="45"
              r="35"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="14"
              strokeDasharray="44 176"
              strokeDashoffset="-176"
              transform="rotate(-90 45 45)"
            />
          </svg>

          <div className={styles["donut-legend"]}>
            {legend.map((item, index) => (
              <div className={styles["legend-item"]} key={index}>
                <div
                  className={styles["legend-dot"]}
                  style={{ background: item.color }}
                ></div>
                <span className={styles["legend-label"]}>{item.label}</span>
                <span className={styles["legend-val"]}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonutChart;