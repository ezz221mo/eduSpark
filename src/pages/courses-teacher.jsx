import { useState } from "react";
import Sidebar from "../components/course-editor-teacher/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatsBanner from "../components/courses-teacher/StatsBanner";
import FiltersBar from "../components/courses-teacher/FiltersBar";
import CoursesGrid from "../components/courses-teacher/CoursesGrid";
import CreateCourseModal from "../components/courses-teacher/CreateCourseModal";
import DetailModal from "../components/courses-teacher/DetailModal";
import Toast from "../components/courses-teacher/Toast";

import styles from "../assets/css/courses-teacher.module.css"

const COURSES = [
  {
    id: 1,
    name: "المجموعة الشمسية والفضاء",
    subject: "science",
    grade: "الصف الثامن أ",
    students: 32,
    progress: 75,
    emoji: "🌌",
    color: "#1e293b",
    lessons: [
      "مقدمة في المجموعة الشمسية",
      "الكواكب وخصائصها",
      "الشمس وطبقاتها",
      "الكويكبات والمذنبات",
      "تاريخ استكشاف الفضاء",
      "المشروع النهائي"
    ],
    done: [0, 1, 2, 3],
    next: 4
  },
  {
    id: 2,
    name: "أساسيات الجبر",
    subject: "math",
    grade: "الصف السابع ب",
    students: 28,
    progress: 60,
    emoji: "📐",
    color: "#1d4ed8",
    lessons: [
      "المتغيرات والتعبيرات",
      "حل المعادلات الخطية",
      "المتباينات",
      "أنظمة المعادلات",
      "رسم الدوال",
      "مسائل تطبيقية"
    ],
    done: [0, 1, 2],
    next: 3
  }
];

const SUBJECTS = {
  science: "العلوم",
  math: "الرياضيات",
  english: "الإنجليزية",
  art: "الفنون"
};

export default function TeacherCoursesPage() {
  const [courses, setCourses] = useState(COURSES);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // Sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  const filteredCourses = courses.filter((c) => {
    const matchF = filter === "all" || c.subject === filter;
    const matchS = c.name.includes(search) || c.grade.includes(search);
    return matchF && matchS;
  });

  const openDetail = (course) => setSelectedCourse(course);

  const createCourse = (name) => {
    if (!name) {
      setToastMsg({ msg: "⚠️ أدخل اسم الكورس", type: "error" });
      return;
    }

    setToastMsg({
      msg: `✅ تم إنشاء كورس "${name}"`,
      type: "success"
    });

    setShowCreate(false);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      ></div>

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div className={styles["main"]}>
        <Topbar
          onCreate={() => setShowCreate(true)}
          onMenuClick={openSidebar}
        />

        <div className={styles["content"]}>
          <StatsBanner />

          <FiltersBar
            setFilter={setFilter}
            setSearch={setSearch}
          />

          <CoursesGrid
            courses={filteredCourses}
            openDetail={openDetail}
            SUBJECTS={SUBJECTS}
          />
        </div>
      </div>

      {/* Modals */}
      {showCreate && (
        <CreateCourseModal
          onClose={() => setShowCreate(false)}
          onCreate={createCourse}
        />
      )}

      {selectedCourse && (
        <DetailModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          SUBJECTS={SUBJECTS}
        />
      )}

      {toastMsg && <Toast {...toastMsg} />}
    </>
  );
}