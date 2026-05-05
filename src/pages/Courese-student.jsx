import { useState, useEffect } from "react";
import { lectures } from "../data/lectures";

import Sidebar from "../components/courese-student/Sidebar";
import Tabs from "../components/courese-student/Tabs";
import VideoPlayer from "../components/courese-student/VideoPlayer";
import Notes from "../components/courese-student/Notes";
import Lab from "../components/courese-student/Lab";
import Quiz from "../components/courese-student/Quiz";
import Assignment from "../components/courese-student/Assignment";
import QandA from "../components/courese-student/QandA";
import RightPanel from "../components/courese-student/RightPanel";

import styles from "../assets/css/courese-student.module.css";

export default function CourseStudent() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completedLectures, setCompletedLectures] = useState(new Set());
  const [activeTab, setActiveTab] = useState("video");
  const [isDark, setIsDark] = useState(false);

  const lecture = lectures[currentIdx];

  const showToast = (msg) => alert(msg);
  const triggerConfetti = () => console.log("🎉 Confetti!");

  const toggleComplete = () => {
    const newSet = new Set(completedLectures);

    if (newSet.has(lecture.id)) newSet.delete(lecture.id);
    else newSet.add(lecture.id);

    setCompletedLectures(newSet);

    showToast(
      newSet.has(lecture.id)
        ? "✅ تم وضع علامة مكتمل!"
        : "↩️ تم إلغاء علامة المكتمل"
    );

    if (newSet.has(lecture.id)) triggerConfetti();
  };

  const navigatePrev = () => {
    if (currentIdx > 0) setCurrentIdx(currentIdx - 1);
  };

  const navigateNext = () => {
    if (currentIdx < lectures.length - 1)
      setCurrentIdx(currentIdx + 1);
  };

  function toggleTheme() {
    setIsDark((prev) => {
      const newValue = !prev;
      document.body.classList.toggle("dark-theme", newValue);
      localStorage.setItem("theme", newValue ? "dark" : "light");
      return newValue;
    });
  }

  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved === "dark") {
      setIsDark(true);
      document.body.classList.add("dark-theme");
    }
  }, []);

  return (
    <div className={styles["course-student"]}>

      {/* Sidebar */}
      <Sidebar
        lectures={lectures}
        currentIdx={currentIdx}
        setCurrentIdx={setCurrentIdx}
        completedLectures={completedLectures}
      />

      {/* MAIN AREA */}
      <div className={styles["main"]}>

        {/* TOPBAR */}
        <header className={styles["topbar"]}>
          <button onClick={toggleComplete}>
            {completedLectures.has(lecture.id)
              ? "Mark Incomplete"
              : "Mark Complete"}
          </button>

          <div className={styles["topbar-breadcrumb"]}>
            <a href="#">كورساتي</a>
            <span>›</span>
            <a href="#">البناء الضوئي</a>
            <span>›</span>
            <span className={styles["current"]}>
              {lecture.title}
            </span>
          </div>

          <div className={styles["topbar-right"]}>
            <button
              className={styles["icon-btn"]}
              onClick={toggleTheme}
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            <button className={styles["icon-btn"]}>🔖</button>
            <button className={styles["icon-btn"]}>🔔</button>

            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg,var(--primary),var(--primary-dark))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "800",
                color: "#fff",
                fontSize: "12px",
              }}
            >
              EJ
            </div>
          </div>
        </header>

        {/* CONTENT LAYOUT (FIXED) */}
        <div className={styles["content-layout"]}>

          {/* MAIN CONTENT */}
          <div className={styles["course-main"]}>

            <Tabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            <div className={styles["tab-content"]}>
              {activeTab === "video" && (
                <VideoPlayer lecture={lecture} />
              )}
              {activeTab === "notes" && (
                <Notes lecture={lecture} />
              )}
              {activeTab === "lab" && (
                <Lab lecture={lecture} />
              )}
              {activeTab === "quiz" && (
                <Quiz lecture={lecture} />
              )}
              {activeTab === "assignment" && (
                <Assignment lecture={lecture} />
              )}
              {activeTab === "qanda" && (
                <QandA lecture={lecture} />
              )}
            </div>

          </div>

          {/* RIGHT PANEL (FIXED PROPS) */}
          <RightPanel
            lecture={lecture}
            completedLectures={completedLectures}
            setCompletedLectures={setCompletedLectures}
            showToast={showToast}
            triggerConfetti={triggerConfetti}
            navigatePrev={navigatePrev}
            navigateNext={navigateNext}
          />

        </div>

        {/* NAV BUTTONS */}
        <div className={styles["nav-btn-row"]}>
          <button
            onClick={navigatePrev}
            disabled={currentIdx === 0}
          >
            ← السابق
          </button>

          <button
            onClick={navigateNext}
            disabled={currentIdx === lectures.length - 1}
          >
            التالي →
          </button>
        </div>

      </div>
    </div>
  );
}