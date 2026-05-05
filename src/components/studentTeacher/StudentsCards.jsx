import styles from "../../assets/css/studentTeacher.module.css"

export default function StudentsCards({ students, onSelect }) {
  return (
    <div id="cardsView">
      <div className={styles["students-grid"]}>

        {students.map((s) => (
          <div
            key={s.id}
            className={styles["student-card"]}
            onClick={() => onSelect?.(s)}
          >

            {/* Avatar */}
            <div
              className={styles["sc-avatar"]}
              style={{ background: s.color }}
            >
              {s.name.split(" ").map((w) => w[0]).join("")}
            </div>

            {/* Name */}
            <div className={styles["sc-name"]}>{s.name}</div>

            {/* Class */}
            <div className={styles["sc-class"]}>صف {s.class}</div>

            {/* Risk */}
            <div className={`sc-risk ${s.risk}`}>
              {s.risk === "high"
                ? "⚠️ خطر"
                : s.risk === "medium"
                ? "⚡ متوسط"
                : "✅ طبيعي"}
            </div>

            {/* Stats */}
            <div className={styles["sc-stats"]}>

              <div className={styles["sc-stat"]}>
                <div className={styles["sc-value"]}>{s.gradeNum}%</div>
                <div className={styles["sc-label"]}>الدرجة</div>
              </div>

              <div className={styles["sc-stat"]}>
                <div className={styles["sc-value"]}>{s.attendance}%</div>
                <div className={styles["sc-label"]}>الحضور</div>
              </div>

            </div>

            {/* Action */}
            <button
              className={styles["sc-btn"]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect?.(s);
              }}
            >
              عرض التفاصيل
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}