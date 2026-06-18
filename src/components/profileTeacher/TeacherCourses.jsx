import { Link } from "react-router-dom";
import styles from "../../assets/css/TeacherPage.module.css"

const courses = [
  {
    id: 1,
    title: "مقدمة في بايثون للأطفال",
    students: 800,
    rating: 4.9,
    price: "99 ر.س",
    lessons: 12,
    icon: "🐍",
    gradient: "linear-gradient(135deg,#1a2e1a,#2d5a27)",
    level: "مبتدئ",
  },
  {
    id: 2,
    title: "أساسيات تطوير الويب للأطفال",
    students: 908,
    rating: 4.9,
    price: "119 ر.س",
    lessons: 14,
    icon: "💻",
    gradient: "linear-gradient(135deg,#1a1a2e,#16213e)",
    level: "مبتدئ",
  },
];

export default function TeacherCourses() {
  return (
    <section className={styles["card"]}>

      {/* Header */}
      <div className={styles["card-header"]}>
        <h2>دوراتي</h2>
        <Link className={styles["view-all"]} to="/courses">
          ← عرض الكل
        </Link>
      </div>

      {/* Grid */}
      <div className={styles["courses-grid"]}>
        {courses.map((course) => (
          <div className={styles["course-card"]} key={course.id}>

            <div
              className={styles["course-img"]}
              style={{ background: course.gradient }}
            >
              {course.icon}
              <span className={styles["course-badge"]}>{course.level}</span>
            </div>

            <div className={styles["course-body"]}>

              <div className={styles["course-title"]}>{course.title}</div>

              <div className={styles["course-meta"]}>
                📚 {course.lessons} درس &nbsp;·&nbsp; 👥 {course.students} طالب
              </div>

              <div className={styles["course-footer"]}>

                <div>
                  <div className={styles["stars"]}>★★★★★</div>
                  <div className={styles["course-rating"]}>{course.rating}</div>
                </div>

                <div className={styles["course-price"]}>{course.price}</div>

              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}