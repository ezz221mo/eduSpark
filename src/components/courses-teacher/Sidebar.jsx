import "../../assets/css/courses-teacher.module.css";

export default function Sidebar() {
  return (
    <aside className="sidebar" id="sidebar">

      <a href="index.html" className="sidebar-logo">
        <div className="logo-box">E</div>
        <span className="logo-name">EVO<span>LVE</span></span>
      </a>

      {/* الرئيسية */}
      <div className="sidebar-section">
        <div className="sidebar-label">الرئيسية</div>

        <button className="nav-item" onClick={() => window.location.href = "teacher_dashboard.html"}>
          <span className="nav-icon">🏠</span> لوحة التحكم
        </button>

        <button className="nav-item active">
          <span className="nav-icon">📚</span> الكورسات
        </button>

        <button className="nav-item" onClick={() => window.location.href = "students.html"}>
          <span className="nav-icon">👥</span> الطلاب
        </button>

        <button className="nav-item" onClick={() => window.location.href = "schedule.html"}>
          <span className="nav-icon">📅</span> الجدول الدراسي
        </button>

        <button className="nav-item" onClick={() => window.location.href = "sparky.html"}>
          <span className="nav-icon">🤖</span> المساعد الذكي
        </button>
      </div>

      {/* الأدوات */}
      <div className="sidebar-section">
        <div className="sidebar-label">الأدوات</div>

        <button className="nav-item" onClick={() => window.location.href = "messages.html"}>
          <span className="nav-icon">💬</span>
          الرسائل <span className="nav-badge">5</span>
        </button>

        <button className="nav-item" onClick={() => window.location.href = "library.html"}>
          <span className="nav-icon">📖</span> المكتبة
        </button>

        <button className="nav-item" onClick={() => window.location.href = "settings.html"}>
          <span className="nav-icon">⚙️</span> الإعدادات
        </button>
      </div>

      {/* profile */}
      <div className="sidebar-profile">
        <a href="profile_teacher.html" className="profile-card">
          <div className="p-avatar">م أ</div>
          <div>
            <div className="p-name">أ. محمد أحمد</div>
            <div className="p-role">معلم</div>
          </div>
        </a>
      </div>

    </aside>
  );
}