import { useState } from "react";
import Tabs from "./Tabs";
import VideoPlayer from "./VideoPlayer";
import Notes from "./Notes";
import Lab from "./Lab";
import Quiz from "./Quiz";
import Assignment from "./Assignment";
import QandA from "./QandA";
import RightPanel from "./RightPanel"; // مكون فرعي للجانب الأيمن
import Breadcrumb from "./Breadcrumb"; // مكون فرعي لعرض المسار
import Hamburger from "./Hamburger"; // زر الهامبرغر

export default function LectureMain({ lecture, completedLectures, setCompletedLectures, showToast, triggerConfetti, navigatePrev, navigateNext }) {
  const [activeTab, setActiveTab] = useState("video");

  const toggleComplete = () => {
    const newSet = new Set(completedLectures);
    if (newSet.has(lecture.id)) newSet.delete(lecture.id);
    else newSet.add(lecture.id);
    setCompletedLectures(newSet);
    showToast(newSet.has(lecture.id) ? "✅ تم وضع علامة مكتمل!" : "↩️ تم وضع علامة غير مكتمل");
    if (newSet.has(lecture.id)) triggerConfetti();
  };

  return (
    <div className="main">
      <header className="topbar">
        <div className="topbar-left">
          <Hamburger />
          <Breadcrumb lectureTitle={lecture.title} />
        </div>
        <div className="topbar-right">
          <button className="icon-btn" onClick={() => console.log("Toggle Theme")}>🌙</button>
          <button className="icon-btn" title="المفضلة">🔖</button>
          <button className="icon-btn" title="الإشعارات">🔔<span className="notif-dot"></span></button>
          <div style={{
            width:34, height:34, borderRadius:"50%",
            background:"linear-gradient(135deg,var(--primary),var(--primary-dark))",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontWeight:800, color:"#fff", fontSize:12, cursor:"pointer"
          }}>EJ</div>
        </div>
      </header>

      <div className="content-layout">
        {/* CONTENT AREA */}
        <div className="course-main" id="courseMain">
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
          {activeTab === "video" && <VideoPlayer lecture={lecture} />}
          {activeTab === "notes" && <Notes lecture={lecture} />}
          {activeTab === "lab" && <Lab lecture={lecture} />}
          {activeTab === "quiz" && <Quiz lecture={lecture} />}
          {activeTab === "assignment" && <Assignment lecture={lecture} />}
          {activeTab === "qanda" && <QandA lecture={lecture} />}
        </div>

        {/* RIGHT PANEL */}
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
    </div>
  );
}