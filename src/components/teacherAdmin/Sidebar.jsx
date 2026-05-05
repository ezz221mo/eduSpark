export default function Sidebar() {
  return (
<aside className="sidebar" id="sidebar">
    <a href="index.html" className="sidebar-logo">
        <div className="logo-box">E</div>
        <div><span className="logo-name">EVO<span>LVE</span></span><span className="admin-tag">ADMIN</span></div>
    </a>
    <div className="sidebar-section">
        <div className="sidebar-label">الرئيسية</div>
        <a href="admin_dashboard.html" className="nav-item"><span className="nav-icon">🏠</span> لوحة الإدارة<span className="nav-badge red">7</span></a>
        <a href="users.html" className="nav-item"><span className="nav-icon">👥</span> المستخدمون</a>
        <a href="courses.html" className="nav-item"><span className="nav-icon">📚</span> الدورات</a>
        <a href="teachers.html" className="nav-item active"><span className="nav-icon">👨‍🏫</span> المعلمون</a>
        <a href="students.html" className="nav-item"><span className="nav-icon">🎓</span> الطلاب</a>
    </div>
    <div className="sidebar-section">
        <div className="sidebar-label">الإدارة</div>
        <a href="reports.html" className="nav-item"><span className="nav-icon">📊</span> التقارير</a>
        <a href="payments.html" className="nav-item"><span className="nav-icon">💳</span> المدفوعات<span className="nav-badge orange">3</span></a>
        <a href="course_approvals.html" className="nav-item"><span className="nav-icon">✅</span> قبول الكورسات</a>
        <a href="schedule.html" className="nav-item"><span className="nav-icon">📅</span> الجداول</a>
    </div>
    <div className="sidebar-section">
        <div className="sidebar-label">النظام</div>
        <a href="settings.html" className="nav-item"><span className="nav-icon">⚙️</span> الإعدادات</a>
    </div>
    <div className="sidebar-profile">
        <a href="#" className="profile-card">
            <div className="p-avatar">أد</div>
            <div><div className="p-name">أ. أحمد الإداري</div><div className="p-role">مسؤول النظام</div></div>
        </a>
    </div>
</aside>
  );
}