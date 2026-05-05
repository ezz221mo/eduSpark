import styles from "../../assets/css/TeacherPage.module.css"

export default function TeacherSidebar() {
  const stats = [
    { value: "2.5K", label: "طالب" },
    { value: "4.9⭐", label: "التقييم" },
    { value: "15", label: "دورة" },
  ];

  const info = [
    { icon: "📍", text: "الرياض، المملكة العربية السعودية" },
    { icon: "🌐", text: "العربية، الإنجليزية" },
    { icon: "📅", text: "انضم في سبتمبر 2021" },
  ];

  return (
    <aside className={styles["sidebar"]}>

      {/* Profile Card */}
      <div className={styles["profile-card"]}>

        <div className={styles["avatar-wrap"]}>
          <div className={styles["avatar"]}>👨‍💻</div>
          <div className={styles["online-dot"]} title="متصل الآن" />
        </div>

        <h1 className={styles["profile-name"]}>أ. علي الشيخ</h1>
        <div className={styles["profile-role"]}>خبير علوم الحاسب</div>

        {/* Stats */}
        <div className={styles["stats"]}>
          {stats.map((item, index) => (
            <div key={index}>
              <span className={styles["stat-num"]}>{item.value}</span>
              <span className={styles["stat-label"]}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <button className={styles["btn-book"]}>📅 احجز حصة</button>
        <button className={styles["btn-msg"]}>✉️ راسله</button>

      </div>

      {/* Info Card */}
      <div className={styles["info-card"]}>
        {info.map((item, index) => (
          <div className={styles["info-item"]} key={index}>
            <div className={styles["info-icon"]}>{item.icon}</div>
            <span>{item.text}</span>
          </div>
        ))}
      </div>

    </aside>
  );
}