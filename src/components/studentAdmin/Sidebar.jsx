import styles from "../../assets/css/StudentsPage.module.css"

const Sidebar = () => {

  const menu = [
    {
      section: "الرئيسية",
      items: [
        { label: "لوحة الإدارة", icon: "🏠", href: "admin_dashboard.html", badge: 7, color: "red", active: true },
        { label: "المستخدمون", icon: "👥", href: "users.html" },
        { label: "الدورات", icon: "📚", href: "courses.html" },
        { label: "المعلمون", icon: "👨‍🏫", href: "teachers.html" },
        { label: "الطلاب", icon: "🎓", href: "students.html" }
      ]
    },
    {
      section: "الإدارة",
      items: [
        { label: "التقارير", icon: "📊", href: "reports.html" },
        { label: "المدفوعات", icon: "💳", href: "payments.html", badge: 3, color: "orange" },
        { label: "قبول الكورسات", icon: "✅", href: "course_approvals.html" },
        { label: "الجداول", icon: "📅", href: "schedule.html" }
      ]
    },
    {
      section: "النظام",
      items: [
        { label: "الإعدادات", icon: "⚙️", href: "settings.html" }
      ]
    }
  ];

  return (
    <aside className={styles["sidebar"]} id="sidebar">

      {/* Logo */}
      <a href="index.html" className={styles["sidebar-logo"]}>
        <div className={styles["logo-box"]}>E</div>
        <div>
          <span className={styles["logo-name"]}>
            EVO<span>LVE</span>
          </span>
          <span className={styles["admin-tag"]}>ADMIN</span>
        </div>
      </a>

      {/* Menu */}
      {menu.map((section, i) => (
        <div className={styles["sidebar-section"]} key={i}>

          <div className={styles["sidebar-label"]}>
            {section.section}
          </div>

          {section.items.map((item, j) => (
            <a
              key={j}
              href={item.href}
              className={`nav-item ${item.active ? "active" : ""}`}
            >
              <span className={styles["nav-icon"]}>{item.icon}</span>

              {item.label}

              {item.badge && (
                <span className={`nav-badge ${item.color}`}>
                  {item.badge}
                </span>
              )}
            </a>
          ))}

        </div>
      ))}

      {/* Profile */}
      <div className={styles["sidebar-profile"]}>

        <a href="#" className={styles["profile-card"]}>

          <div className={styles["p-avatar"]}>أد</div>

          <div>
            <div className={styles["p-name"]}>أ. أحمد الإداري</div>
            <div className={styles["p-role"]}>مسؤول النظام</div>
          </div>

        </a>

      </div>

    </aside>
  );
};

export default Sidebar;