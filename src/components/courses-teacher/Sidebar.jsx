import { Link, useLocation } from "react-router-dom";
import "../../assets/css/courses-teacher.module.css";

export default function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar" id="sidebar">

      <Link to="/index" className="sidebar-logo">
        <div className="logo-box">Z</div>
        <span className="logo-name">Z<span>ED</span></span>
      </Link>

      <div className="sidebar-section">
        <div className="sidebar-label">الرئيسية</div>

        <Link to="/TeacherDashboard" className={`nav-item${isActive("/TeacherDashboard") ? " active" : ""}`}>
          <span className="nav-icon">🏠</span> لوحة التحكم
        </Link>

        <Link to="/TeacherCourses" className={`nav-item${isActive("/TeacherCourses") ? " active" : ""}`}>
          <span className="nav-icon">📚</span> الكورسات
        </Link>

        <Link to="/studentTeacher" className={`nav-item${isActive("/studentTeacher") ? " active" : ""}`}>
          <span className="nav-icon">👥</span> الطلاب
        </Link>

        <Link to="#" className="nav-item">
          <span className="nav-icon">📅</span> الجدول الدراسي
        </Link>

        <Link to="/Sparky" className={`nav-item${isActive("/Sparky") ? " active" : ""}`}>
          <span className="nav-icon">🤖</span> المساعد الذكي
        </Link>

        <Link to="/Schedule" className={`nav-item${isActive("/Schedule") ? " active" : ""}`}>
          <span className="nav-icon">📅</span> الجدول الدراسي
        </Link>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-label">الأدوات</div>

        <Link to="/Messages" className={`nav-item${isActive("/Messages") ? " active" : ""}`}>
          <span className="nav-icon">💬</span>
          الرسائل <span className="nav-badge">5</span>
        </Link>

        <Link to="/Library" className={`nav-item${isActive("/Library") ? " active" : ""}`}>
          <span className="nav-icon">📖</span> المكتبة
        </Link>

        <Link to="/Settings" className={`nav-item${isActive("/Settings") ? " active" : ""}`}>
          <span className="nav-icon">⚙️</span> الإعدادات
        </Link>
        <Link to="/AboutUs" className={`nav-item${isActive("/AboutUs") ? " active" : ""}`}>
          <span className="nav-icon">ℹ️</span> عن المنصة
        </Link>
      </div>

      <div className="sidebar-profile">
        <Link to="/TeacherPage" className="profile-card">
          <div className="p-avatar">م أ</div>
          <div>
            <div className="p-name">أ. محمد أحمد</div>
            <div className="p-role">معلم</div>
          </div>
        </Link>
      </div>

    </aside>
  );
}
