import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../components/course-builder/Sidebar";
import Topbar from "../components/course-builder/Topbar";
import StatsBar from "../components/course-builder/StatsBar";
import SectionsBuilder from "../components/course-builder/SectionsBuilder";
import RightPanel from "../components/course-builder/RightPanel";
import EditLessonModal from "../components/course-builder/EditLessonModal";
import Toast from "../components/course-builder/Toast";
import styles from "../assets/css/course-builder.module.css"
import useCurriculum from "../hooks/useCurriculum";

export default function CourseBuilder() {
  const navigate = useNavigate();
  const curriculum = useCurriculum();

  return (
    <>
      <div className={styles["sidebar-overlay"]} id="overlay"></div>

      <Sidebar />

      <div className={styles["main"]}>
        <Topbar {...curriculum} />

        <div className={styles["content"]}>
          {/* Breadcrumb */}
          <div className={styles["breadcrumb"]}>
            <Link to="/TeacherDashboard">لوحة التحكم</Link>
            <i className="fas fa-chevron-left" style={{ fontSize: "9px" }}></i>
            <Link to="/CreateLesson">إنشاء كورس</Link>
            <i className="fas fa-chevron-left" style={{ fontSize: "9px" }}></i>
            <span style={{ color: "var(--text)", fontWeight: 600 }}>منهج الكورس</span>
          </div>

          {/* Page Header */}
          <div className={styles["page-header"]}>
            <div>
              <h1>📐 منهج الكورس</h1>
              <p>رتّب أقسامك ودروسك — اسحب وأفلت لتغيير الترتيب</p>
            </div>
            <div className={styles["header-actions"]}>
              <button
                className="btn btn-ghost"
                onClick={() => navigate("/CreateLesson")}
              >
                ← رجوع
              </button>
              <button className="btn btn-ghost" onClick={curriculum.expandAll}>
                <i className="fas fa-expand-alt"></i> توسيع الكل
              </button>
              <button className="btn btn-primary" onClick={curriculum.publishCurriculum}>
                🚀 نشر الكورس
              </button>
            </div>
          </div>

          <StatsBar />

          <div className={styles["builder-grid"]}>
            <SectionsBuilder {...curriculum} />
            <RightPanel />
          </div>
        </div>
      </div>

      <EditLessonModal {...curriculum} />
      <Toast />
    </>
  );
}