import { useState } from "react";
import styles from "../../assets/css/course-builder.module.css"

export default function EditLessonModal({ saveLesson, closeModal }) {
  const [lessonType, setLessonType] = useState("video");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(15);
  const [url, setUrl] = useState("");
  const [isFree, setIsFree] = useState(false);
  const [isRequired, setIsRequired] = useState(true);
  const [notesEnabled, setNotesEnabled] = useState(true);

  const lessonTypes = [
    { type: "video", label: "فيديو", icon: "🎬" },
    { type: "live", label: "مباشر", icon: "📡" },
    { type: "text", label: "نص", icon: "📄" },
    { type: "quiz", label: "اختبار", icon: "❓" },
    { type: "task", label: "مهمة", icon: "✅" },
    { type: "file", label: "ملف", icon: "📎" },
  ];

  return (
    <div className={styles["modal-overlay"]}>
      <div className={styles["modal"]}>
        {/* Header */}
        <div className={styles["modal-head"]}>
          <div className={styles["modal-head-icon"]}>📝</div>
          <h3>تعديل الدرس</h3>
          <button className={styles["modal-close"]} onClick={closeModal}>×</button>
        </div>

        {/* Body */}
        <div className={styles["modal-body"]}>
          {/* Lesson Type */}
          <div className={styles["field"]}>
            <label className={styles["field-label"]}>نوع الدرس</label>
            <div className={styles["type-grid"]}>
              {lessonTypes.map((lt) => (
                <div
                  key={lt.type}
                  className={`type-option ${lessonType === lt.type ? "selected" : ""}`}
                  onClick={() => setLessonType(lt.type)}
                >
                  <span className={styles["type-icon"]}>{lt.icon}</span>{lt.label}
                </div>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className={styles["field"]}>
            <label className={styles["field-label"]}>
              عنوان الدرس <span style={{ color: "var(--danger)" }}>*</span>
            </label>
            <input
              type="text"
              placeholder="مثال: مقدمة في البرمجة الكائنية"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className={styles["field"]}>
            <label className={styles["field-label"]}>وصف مختصر</label>
            <textarea
              placeholder="ما الذي سيتعلمه الطالب في هذا الدرس؟"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Duration & URL */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div className={styles["field"]}>
              <label className={styles["field-label"]}>المدة (دقيقة)</label>
              <input
                type="number"
                value={duration}
                min={1}
                max={300}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
            <div className={styles["field"]}>
              <label className={styles["field-label"]}>رابط الفيديو / الملف</label>
              <input
                type="url"
                placeholder="https://..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
          </div>

          {/* Toggles */}
          <div>
            <div className={styles["toggle-row"]}>
              <div>
                <div className={styles["label"]}>معاينة مجانية</div>
                <div className={styles["sub"]}>يمكن للزوار مشاهدة هذا الدرس قبل التسجيل</div>
              </div>
              <label className={styles["toggle"]}>
                <input
                  type="checkbox"
                  checked={isFree}
                  onChange={() => setIsFree(!isFree)}
                />
                <span className={styles["toggle-slider"]}></span>
              </label>
            </div>

            <div className={styles["toggle-row"]}>
              <div>
                <div className={styles["label"]}>إلزامي للإتمام</div>
                <div className={styles["sub"]}>يجب إكماله للانتقال للدرس التالي</div>
              </div>
              <label className={styles["toggle"]}>
                <input
                  type="checkbox"
                  checked={isRequired}
                  onChange={() => setIsRequired(!isRequired)}
                />
                <span className={styles["toggle-slider"]}></span>
              </label>
            </div>

            <div className={styles["toggle-row"]}>
              <div>
                <div className={styles["label"]}>تمكين الملاحظات</div>
                <div className={styles["sub"]}>يمكن للطالب كتابة ملاحظات أثناء الدرس</div>
              </div>
              <label className={styles["toggle"]}>
                <input
                  type="checkbox"
                  checked={notesEnabled}
                  onChange={() => setNotesEnabled(!notesEnabled)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={styles["modal-foot"]}>
          <button className="btn btn-ghost" onClick={closeModal}>إلغاء</button>
          <button
            className="btn btn-primary"
            onClick={() =>
              saveLesson({ lessonType, title, description, duration, url, isFree, isRequired, notesEnabled })
            }
          >
            💾 حفظ الدرس
          </button>
        </div>
      </div>
    </div>
  );
}