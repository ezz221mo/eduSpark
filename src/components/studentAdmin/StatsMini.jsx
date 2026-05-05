import styles from "../../assets/css/StudentsPage.module.css"

export default function StatsMini({ students }) {

  const total = students.length;
  const active = students.filter(s => s.status === "نشط").length;
  const risk = students.filter(s => s.status === "في خطر").length;

  const avg =
    total > 0
      ? Math.round(
          students.reduce((sum, s) => sum + s.progress, 0) / total
        )
      : 0;

  const stats = [
    {
      label: "إجمالي الطلاب",
      value: total,
      icon: "🎓",
      bg: "#eff6ff",
      delay: ".05s"
    },
    {
      label: "نشط",
      value: active,
      icon: "✅",
      bg: "#D1FAE5",
      delay: ".1s"
    },
    {
      label: "في خطر",
      value: risk,
      icon: "⚠️",
      bg: "#FEE2E2",
      delay: ".15s"
    },
    {
      label: "متوسط الإنجاز",
      value: `${avg}%`,
      icon: "📊",
      bg: "#FEF3C7",
      delay: ".2s"
    }
  ];

  return (
    <div className={styles["stats-mini"]}>

      {stats.map((item, index) => (
        <div
          key={index}
          className={styles["sm-card"]}
          style={{ animationDelay: item.delay }}
        >

          <div
            className={styles["sm-icon"]}
            style={{ background: item.bg }}
          >
            {item.icon}
          </div>

          <div>
            <div className={styles["sm-val"]}>{item.value}</div>
            <div className={styles["sm-lbl"]}>{item.label}</div>
          </div>

        </div>
      ))}

    </div>
  );
}