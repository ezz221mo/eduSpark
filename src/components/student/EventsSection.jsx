import styles from"../../assets/css/student-style.module.css"

export default function EventsSection({ events = [] }) {
  return (
    <div className={styles["events-section"]}>
      <div className={styles["section-header"]}>
        <h3>Up Next</h3>
      </div>

      {events.map((event, index) => (
        <div
          key={index}
          className={styles["event-card"]}
          style={event.highlight ? { borderLeftColor: "var(--accent-orange)" } : {}}
        >
          <p className={styles["event-date"]}>{event.date}</p>
          <h4 className={styles["event-title"]}>{event.title}</h4>
          <p className={styles["event-instructor"]}>with {event.instructor}</p>
        </div>
      ))}

      <a href="#" className={styles["view-calendar"]}>
        View Calendar
      </a>
    </div>
  );
}