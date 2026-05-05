import styles from "../../assets/css/TeacherDashboard.module.css"
const students = [
  { name: "محمد حسن", issue: "فاتته 3 واجبات", risk: "high", avatar: "مح" },
  { name: "سارة محمود", issue: "انخفاض الدرجات", risk: "medium", avatar: "سم" },
  { name: "مصطفى رضا", issue: "غاب 4 أيام", risk: "low", avatar: "مر" },
];

const riskConfig = {
  high: { label: "خطر عالٍ", color: "#EF4444" },
  medium: { label: "متوسط", color: "#F5A623" },
  low: { label: "خطر منخفض", color: "#89b084" },
};

export default function AttentionList() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>يحتاج انتباهاً</span>
        <a href="/students" className={styles["card-link"]}>عرض الكل</a>
      </div>

      <div className={styles["attention-list"]}>
        {students.map((student) => {
          const risk = riskConfig[student.risk];

          return (
            <div className={styles["attention-item"]} key={student.name}>
              <div
                className={styles["s-avatar"]}
                style={{ background: risk.color }}
              >
                {student.avatar}
              </div>

              <div>
                <div className={styles["s-name"]}>{student.name}</div>
                <div className={styles["s-issue"]}>{student.issue}</div>
              </div>

              <span className={`risk-badge risk-${student.risk}`}>
                {risk.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}