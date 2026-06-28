import styles from "../../assets/css/ParentDashboard.module.css";

const assignments = [
  {
    title:   "اختبار المجموعة الشمسية",
    subject: "علوم",
    date:    "أمس",
    grade:   "9/10",
    type:    "excellent",
    color:   "green",
  },
  {
    title:   "ورقة عمل الكسور",
    subject: "رياضيات",
    date:    "منذ يومين",
    grade:   "8/10",
    type:    "good",
    color:   "yellow",
  },
  {
    title:   "قراءة قصة الأمير الصغير",
    subject: "لغة عربية",
    date:    "منذ 3 أيام",
    grade:   "10/10",
    type:    "excellent",
    color:   "blue",
  },
];

const Assignments = () => {
  return (
    <div className={styles["assignments-card"]}>
      <div className={styles["card-title"]}>الواجبات الأخيرة</div>

      <div className={styles["assignments-list"]}>
        {assignments.map((a, i) => (
          <div key={i} className={styles["assignment-item"]}>
            <div
              className={styles["assignment-marker"]}
              style={{
                background:
                  a.color === "green" ? "#22c55e"
                  : a.color === "yellow" ? "#f59e0b"
                  : "#3b82f6",
              }}
            />

            <div className={styles["assignment-info"]}>
              <div className={styles["assignment-title"]}>{a.title}</div>
              <div className={styles["assignment-subject"]}>{a.subject}</div>
              <div className={styles["assignment-date"]}>{a.date}</div>
            </div>

            <div
              className={`${styles["assignment-grade"]} ${styles[a.type]}`}
            >
              {a.grade}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assignments;
