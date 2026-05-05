import styles from "../../assets/css/TeacherDashboard.module.css"

const events = [
  {
    time: "اليوم، 4:00 مساءً",
    title: "حصة فنون مباشرة",
    sub: "مع أ. جونسون",
    color: "default",
  },
  {
    time: "غداً، 10:00 صباحاً",
    title: "مراجعة رياضيات",
    sub: "الصف العاشر ب · قاعة 204",
    color: "yellow",
  },
];

export default function Upcoming() {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>القادم</span>
        <a href="/schedule" className={styles["card-link"]}>
          عرض التقويم
        </a>
      </div>

      <div className={styles["up-next-body"]}>
        {events.map((event, index) => (
          <div className={styles["event-card"]} key={index}>
            <div
              className={`event-dot ${event.color === "yellow" ? "yellow" : ""}`}
            />

            <div>
              <div className={styles["event-time"]}>{event.time}</div>
              <div className={styles["event-title"]}>{event.title}</div>
              <div className={styles["event-sub"]}>{event.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}