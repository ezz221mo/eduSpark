import styles from "../../assets/css/TeacherDashboard.module.css"

const assignments = [
  {
    student: "آلاء كوبر",
    task: "مقال عن المجموعة الشمسية",
    time: "منذ ساعتين",
    status: "pending",
  },
  {
    student: "بلال سميث",
    task: "ورقة الرياضيات #4",
    time: "منذ 4 ساعات",
    status: "pending",
  },
  {
    student: "شارلي براون",
    task: "مشروع علوم",
    time: "منذ يوم",
    status: "late",
  },
];

const statusConfig = {
  pending: { label: "معلّق", class: "status-pending" },
  late: { label: "متأخر", class: "status-late" },
};

export default function GradingTable() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>قائمة التصحيح</span>
        <a href="/assignments" className={styles["card-link"]}>عرض الكل</a>
      </div>

      <div className={styles["table-wrap"]}>
        <table>
          <thead>
            <tr>
              <th>الطالب</th>
              <th>الواجب</th>
              <th>وقت التسليم</th>
              <th>الحالة</th>
              <th>الإجراء</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((item, index) => {
              const status = statusConfig[item.status];

              return (
                <tr key={index}>
                  <td>
                    <strong>{item.student}</strong>
                  </td>

                  <td>{item.task}</td>

                  <td style={{ color: "var(--muted)" }}>
                    {item.time}
                  </td>

                  <td>
                    <span className={`status-badge ${status.class}`}>
                      {status.label}
                    </span>
                  </td>

                  <td>
                    <button className={styles["grade-btn"]}>تصحيح</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}