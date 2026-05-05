import { useState } from "react";
import Sidebar from "../components/course-editor-teacher/Sidebar";
import Topbar from "../components/course-editor-teacher/Topbar";
import StatsStrip from "../components/course-editor-teacher/StatsStrip";
import SectionCard from "../components/course-editor-teacher/SectionCard";
import useCourse from "../hooks/useCourse";
import CourseHero from "../components/course-editor-teacher/CourseHero";
import Footer from "../components/course-editor-teacher/Footer";
import styles from "../assets/css/course-editor-teacher.module.css";

export default function CourseEdit() {
  const {
    lectures,
    quizzes,
    assignments,
    addLecture,
    deleteItem
  } = useCourse();

  // حالة فتح/إغلاق السايدبار
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <>
      <div className={styles["toast-container"]} id="toastC"></div>

      {/* ✅ إصلاح onClick */}
      <div
        className={`sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      ></div>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div className={styles["main"]}>
        <Topbar onMenuClick={openSidebar} />

        <div className={styles["content"]}>
          <StatsStrip
            lectures={lectures.length}
            quizzes={quizzes.length}
            assignments={assignments.length}
          />

          <CourseHero />

          <SectionCard
            title="المحاضرات"
            icon="🧠"
            bgColor="#EEF2FF"
            items={lectures}
            type="lecture"
            onAdd={addLecture}
            onDelete={deleteItem}
          />

          <SectionCard
            title="الاختبارات"
            icon="🧠"
            bgColor="#EEF2FF"
            items={quizzes}
            type="quiz"
            onAdd={addLecture}
            onDelete={deleteItem}
          />

          <SectionCard
            title="الواجبات"
            icon="🧠"
            items={assignments}
            type="assignment"
            onAdd={addLecture}
            onDelete={deleteItem}
          />
        </div>

        <Footer />
      </div>
    </>
  );
}