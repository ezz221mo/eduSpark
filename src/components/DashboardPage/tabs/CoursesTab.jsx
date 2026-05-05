import { useState } from "react";
import courses from "../../../data/coursesData";
import CourseCard from "../courses/CourseCard";
import styles from "../../../assets/css/dashboard.module.css"

const filters = [
  { id: "all", label: "الكل" },
  { id: "in-progress", label: "قيد التقدم" },
  { id: "completed", label: "مكتملة" },
  { id: "not-started", label: "لم تبدأ" },
];

export default function CoursesTab() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredCourses =
    activeFilter === "all"
      ? courses
      : courses.filter((c) => c.status === activeFilter);

  return (
    <div className="tab-panel active" id="tab-my-courses">
      
      {/* Header */}
      <div className={styles["courses-header"]}>
        <h2 className={styles["section-title"]} style={{ margin: 0 }}>
          📚 كورساتي
        </h2>

        {/* Filters (separated logic) */}
        <div className={styles["courses-filter"]}>
          {filters.map((f) => (
            <button
              key={f.id}
              className={`filter-btn ${activeFilter === f.id ? "active" : ""}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className={styles["courses-grid"]}>
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        ) : (
          <p>لا توجد كورسات ضمن هذا الفلتر</p>
        )}
      </div>
    </div>
  );
}