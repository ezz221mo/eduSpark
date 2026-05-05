import styles from "../../assets/css/ParentDashboard.module.css"
const assignments = [
  {
    title: "اختبار المجموعة الشمسية",
    subject: "علوم",
    date: "أمس",
    grade: "9/10",
    color: "green",
  },
  {
    title: "ورقة عمل الكسور",
    subject: "رياضيات",
    date: "منذ يومين",
    grade: "8/10",
    color: "yellow",
  },
];

const Assignments = () => {
  return (
    <div className={styles["assignments-card"]}>

      <div className={styles["card-title"]}>
        الواجبات الأخيرة
      </div>

      <div className={styles["assignments-list"]}>

        {assignments.map((a, i) => (
          <div key={i} className={styles["assignment-item"]}>

            <div className={`assignment-marker ${a.color}`}></div>

            <div className={styles["assignment-info"]}>
              <div className={styles["assignment-title"]}>
                {a.title}
              </div>

              <div className={styles["assignment-subject"]}>
                {a.subject}
              </div>
               <div className={styles["assignment-date"]}>أمس</div>
            </div>

            <div className={styles["assignment-grade"]}>
              {a.grade}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Assignments;