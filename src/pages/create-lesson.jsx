import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/course-builder/Sidebar";
import Topbar from "../components/layout/Topbar";

import BasicInfo from "../components/create-lesson/BasicInfo";
import ContentUploader from "../components/create-lesson/ContentUploader";
import LearningObjectives from "../components/create-lesson/LearningObjectives";
import Requirements from "../components/create-lesson/Requirements";
import Pricing from "../components/create-lesson/Pricing";
import Schedule from "../components/create-lesson/Schedule";
import CoursePreview from "../components/create-lesson/CoursePreview";
import AISuggestions from "../components/create-lesson/ai/AISuggestions";

import SettingsPanel from "../components/create-lesson/SettingsPanel";
import ChecklistPanel from "../components/create-lesson/ChecklistPanel";
import Footer from "../components/layout/Footer";

import styles from "../assets/css/create-lesson.module.css"
import AiModal from "../components/create-lesson/ai/AiModal";
export default function CreateLesson() {
  const [course, setCourse] = useState({
    title: "",
    desc: "",
    subject: "",
    grade: "",
    type: "",
    duration: 10,
    lang: "العربية",
    price: { original: 599, discount: 299, currency: "ج.م" },
    tags: [],
    objectives: [],
    requirements: []
  });

  const [settings, setSettings] = useState({
    isPublic: true,
    allowComments: true,
    mandatory: false,
    certificate: true,
    notify: true
  });

  const updateField = (key, value) => {
    setCourse((prev) => ({ ...prev, [key]: value }));
  };

  const saveDraft = () => {
    console.log("Saving draft...", course);
    alert("تم حفظ المسودة");
  };

  const publishLesson = () => {
    console.log("Publishing...", { course, settings });
    alert("تم نشر الكورس");
  };
const [modalOpen, setModalOpen] = useState(false);
const [modalTitle, setModalTitle] = useState("");
const [modalIcon, setModalIcon] = useState("🤖");
const [modalBody, setModalBody] = useState(null);
const [modalLoading, setModalLoading] = useState(false);
const [onApply, setOnApply] = useState(() => {});
const openModal = (icon, title, content, applyFn) => {
  setModalIcon(icon);
  setModalTitle(title);
  setModalBody(content);
  setOnApply(() => applyFn);
  setModalLoading(false);
  setModalOpen(true);
};
  return (
    <div className={styles["sidebar-layout"]}>
      <Sidebar />

      <div className={styles["main"]}>
        <Topbar />

        <div className={styles["content"]}>

          {/* Breadcrumb + Header */}
          <div>
            <div className={styles["breadcrumb"]} style={{ marginBottom: "8px" }}>
              <Link to="/TeacherDashboard">لوحة التحكم</Link>
              <span>›</span>
              <Link to="/TeacherCourses">الكورسات</Link>
              <span>›</span>
              <span style={{ color: "var(--text)", fontWeight: 600 }}>
                إنشاء كورس
              </span>
            </div>

            <div className={styles["page-header"]}>
              <div>
                <h1>✏️ إنشاء كورس جديد</h1>
                <p>اكتمل كل الحقول وانشر الكورس ليظهر لطلابك فوراً.</p>
              </div>

              <div className={styles["header-actions"]}>
                <button className="btn btn-ghost" onClick={saveDraft}>
                  💾 حفظ مسودة
                </button>

                <button className="btn btn-primary" onClick={publishLesson}>
                  🚀 نشر الكورس
                </button>
              </div>
            </div>
          </div>

          {/* Stepper */}
          <div className={styles["stepper"]}>
            <div className="step active" id="step1">
              <div className={styles["step-num"]}>1</div>
              <div className={styles["step-label"]}>المعلومات الأساسية</div>
            </div>

            <div className={styles["step-line"]} id="line1"></div>

            <div className="step idle" id="step2">
              <div className={styles["step-num"]}>2</div>
              <div className={styles["step-label"]}>المحتوى</div>
            </div>

            <div className={styles["step-line"]} id="line2"></div>

            <div className="step idle" id="step3">
              <div className={styles["step-num"]}>3</div>
              <div className={styles["step-label"]}>التسعير والجدول</div>
            </div>

            <div className={styles["step-line"]} id="line3"></div>

            <div className="step idle" id="step4">
              <div className={styles["step-num"]}>4</div>
              <div className={styles["step-label"]}>النشر</div>
            </div>
          </div>

          {/* Form Grid */}
          <div className={styles["form-grid"]}>

            {/* LEFT COLUMN */}
            <div className={styles["left-col"]}>

              <BasicInfo course={course} update={updateField} />
              <ContentUploader course={course} update={updateField} />
              <LearningObjectives course={course} update={updateField} />
              <Requirements course={course} update={updateField} />
              <Pricing course={course} update={updateField} />
              <Schedule course={course} update={updateField} />

              

            </div>

            {/* RIGHT COLUMN */}
            <div className={styles["right-col"]}>

              <CoursePreview course={course} />

              <AISuggestions
  onGenerateObjectives={() => {
    update("objectives", [
      ...course.objectives,
      "فهم أساسيات البرمجة",
    ]);
  }}
  onSuggestTags={() => {
    update("tags", ["python", "backend", "programming"]);
  }}
  onWriteDescription={() => {
    update(
      "desc",
      "كورس شامل لتعلم البرمجة من الصفر حتى الاحتراف"
    );
  }}
  onGenerateQuiz={() => {
    console.log("Generate quiz");
  }}
  onGenerateRequirements={() => {
    update("requirements", [
      "جهاز كمبيوتر",
      "اتصال إنترنت",
    ]);
  }}
/>

              <SettingsPanel
                settings={settings}
                setSettings={setSettings}
              />

              <ChecklistPanel course={course} />

            </div>

          </div>
<div className={styles["action-bar"]}>
                <button className="btn btn-ghost" onClick={() => window.history.back()}>
                  ← رجوع
                </button>

                <button className="btn btn-ghost" onClick={saveDraft}>
                  💾 حفظ مسودة
                </button>

                <button className="btn btn-outline">
                  👁 معاينة
                </button>

                <button className="btn btn-primary" onClick={publishLesson}>
                  🚀 نشر الكورس
                </button>
              </div>
        </div>
        <AiModal
  open={modalOpen}
  icon={modalIcon}
  title={modalTitle}
  body={modalBody}
  loading={modalLoading}
  footerVisible={true}
  onClose={() => setModalOpen(false)}
  onApply={onApply}
/>
        <Footer />
      </div>
    </div>
  );
}