import styles from "../../assets/css/course-editor-teacher.module.css";

export default function StatsStrip({
  lectures = 0,
  quizzes = 0,
  assignments = 0,
  students = 0
}) {
  const stats = [
    {
      icon: "📖",
      value: lectures,
      label: "المحاضرات",
      bg: "#eef3ee"
    },
    {
      icon: "🧠",
      value: quizzes,
      label: "الاختبارات",
      bg: "#EEF2FF"
    },
    {
      icon: "📝",
      value: assignments,
      label: "الواجبات",
      bg: "#FEF3C7"
    },
    {
      icon: "👥",
      value: students,
      label: "الطلاب",
      bg: "#f0fdf4"
    }
  ];

  return (
    <div className={styles["stats-strip"]}>
      {stats.map((stat, index) => (
        <div className={styles["strip-stat"]} key={index}>
          <div
            className={styles["strip-icon"]}
            style={{ background: stat.bg }}
          >
            {stat.icon}
          </div>

          <div>
            <div className={styles["strip-val"]}>{stat.value}</div>
            <div className={styles["strip-lbl"]}>{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}