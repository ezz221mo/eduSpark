import StudentRow from "./StudentRow";
import styles from "../../assets/css/StudentsPage.module.css"

export default function StudentsTable({ students }) {

  const total = students.length;

  const pageInfo = `عرض 1-${Math.min(10, total)} من ${total} طالب`;

  const pages = [1, 2, 3, "..."];

  return (
    <div className={styles["card"]}>

      {/* Header */}
      <div className={styles["card-header"]}>

        <span className={styles["card-title"]}>
          قائمة الطلاب
        </span>

        <span className={styles["muted-text"]}>
          {total} طالب
        </span>

      </div>

      {/* Table */}
      <div className={styles["table-wrap"]}>
        <table>

          <thead>
            <tr>
              <th>الطالب</th>
              <th>الصف</th>
              <th>المعلم</th>
              <th>الإنجاز</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => (
              <StudentRow
                key={student.email || index}
                student={student}
              />
            ))}
          </tbody>

        </table>
      </div>

      {/* Pagination */}
      <div className={styles["pagination"]}>

        <span className={styles["page-info"]}>
          {pageInfo}
        </span>

        <div className={styles["page-btns"]}>

          <button className={styles["page-btn"]}>‹</button>

          {pages.map((p, i) => (
            <button
              key={i}
              className={`page-btn ${p === 1 ? "active" : ""}`}
            >
              {p}
            </button>
          ))}

          <button className={styles["page-btn"]}>›</button>

        </div>

      </div>

    </div>
  );
}