import styles from "../../../assets/css/admin.module.css";

const HealthBars = () => {
  const healthData = [
    { label: "الخادم", value: 98, colorClass: "h-green" },
    { label: "قاعدة البيانات", value: 92, colorClass: "h-blue" },
    { label: "التخزين", value: 67, colorClass: "h-orange" },
    { label: "الذاكرة", value: 74, colorClass: "h-red" },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>صحة النظام</span>
      </div>

      <div className={styles["health-grid"]}>
        {healthData.map((item, index) => (
          <div className={styles["health-item"]} key={index}>
            <span className={styles["health-label"]}>{item.label}</span>
            <div className={styles["health-bar-wrap"]}>
              <div
                className={`${styles["health-bar"]} ${item.colorClass}`}
                style={{ width: `${item.value}%` }}
              ></div>
            </div>
            <span className={styles["health-pct"]}>{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthBars;