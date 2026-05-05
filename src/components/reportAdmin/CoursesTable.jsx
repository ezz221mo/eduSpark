import styles from "../../assets/css/ReportsPage.module.css"
const courses = [
  { name: "رياضيات متقدمة", progress: 92, trend: "+5%" },
  { name: "علوم الأحياء", progress: 88, trend: "+3%" },
  { name: "لغة عربية", progress: 85, trend: "+8%" },
  { name: "الفيزياء التطبيقية", progress: 72, trend: "-2%" },
  { name: "الكيمياء العضوية", progress: 68, trend: "+1%" },
];

export default function CoursesTable() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>أفضل الدورات أداءً</span>
      </div>

      <div className={styles["table-wrap"]}>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>الدورة</th>
              <th>الإنجاز</th>
              <th>الاتجاه</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course, i) => (
              <tr key={i}>
                <td><strong>{i + 1}</strong></td>

                <td>{course.name}</td>

                <td>
                  <div className={styles["prog-wrap"]}>
                    <div
                      className={styles["prog-bar"]}
                      style={{
                        width: `${course.progress}%`,
                        background:
                          course.progress >= 85
                            ? "var(--primary)"
                            : "var(--warning)",
                      }}
                    />
                  </div>
                  {course.progress}%
                </td>

                <td>
                  <span
                    className={
                      course.trend.startsWith("-") ? "trend down" : "trend up"
                    }
                  >
                    {course.trend.startsWith("-") ? "▼" : "▲"} {course.trend}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}