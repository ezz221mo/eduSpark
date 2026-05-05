import { useState } from "react";
import styles from "../../assets/css/course-editor-teacher.module.css";

const EMOJIS = ['🌌','🔬','📐','✍️','🎨','🌍','⚡','🧬','🎭','🏛️','🌿','🔭'];
const COLORS = ['#1e293b','#1d4ed8','#7c3aed','#be185d','#065f46','#92400e'];

const CourseHero = ({ course = {}, setCourse = () => {} }) => {
  const [showPicker, setShowPicker] = useState(false);

  // إعطاء قيم افتراضية لأي خاصية مفقودة
  const safeCourse = {
    title: course.title || "",
    description: course.description || "",
    grade: course.grade || "",
    subject: course.subject || "science",
    emoji: course.emoji || "🌌",
    color: course.color || "#1e293b"
  };

  const handleChange = (field, value) => {
    setCourse(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles["course-hero"]}>

      {/* Banner */}
      <div
        className={styles["hero-banner"]}
        style={{ background: safeCourse.color }}
        onClick={() => setShowPicker(prev => !prev)}
      >
        <span className={styles["hero-emoji"]}>{safeCourse.emoji}</span>

        <div className={styles["hero-edit-overlay"]}>
          <button className={styles["hero-edit-btn"]}>✏️ تغيير الغلاف</button>
        </div>
      </div>

      {/* Body */}
      <div className={styles["hero-body"]}>
        <div className={styles["hero-fields"]}>

          {/* Top Fields */}
          <div className={styles["hero-meta-row"]}>

            {/* Title */}
            <div className={styles["field-group"]}>
              <label className={styles["field-label"]}>عنوان الدورة</label>
              <input
                className={styles["field-input"]}
                value={safeCourse.title}
                onChange={(e) => handleChange("title", e.target.value)}
              />
            </div>

            {/* Subject */}
            <div className={styles["field-group"]}>
              <label className={styles["field-label"]}>المادة الدراسية</label>
              <select
                className={styles["field-select"]}
                value={safeCourse.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
              >
                <option value="science">🔬 علوم</option>
                <option value="math">📐 رياضيات</option>
                <option value="arabic">✍️ لغة عربية</option>
                <option value="art">🎨 فنون</option>
                <option value="history">📜 تاريخ</option>
              </select>
            </div>

            {/* Grade */}
            <div className={styles["field-group"]}>
              <label className={styles["field-label"]}>الفصل / الصف</label>
              <select
                className={styles["field-select"]}
                value={safeCourse.grade}
                onChange={(e) => handleChange("grade", e.target.value)}
              >
                <option>الصف السابع أ</option>
                <option>الصف السابع ب</option>
                <option>الصف الثامن أ</option>
                <option>الصف الثامن ب</option>
              </select>
            </div>

          </div>

          {/* Description */}
          <div className={styles["field-group"]}>
            <label className={styles["field-label"]}>وصف الدورة</label>
            <textarea
              className={styles["field-textarea"]}
              value={safeCourse.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* Picker */}
          {showPicker && (
            <div className={styles["picker-section"]}>

              <label className={styles["field-label"]}>إيموجي الغلاف</label>
              <div className={styles["emoji-grid"]}>
                {EMOJIS.map((emoji) => (
                  <div
                    key={emoji}
                    className={`emoji-opt ${safeCourse.emoji === emoji ? "sel" : ""}`}
                    onClick={() => handleChange("emoji", emoji)}
                  >
                    {emoji}
                  </div>
                ))}
              </div>

              <label className={styles["field-label"]} style={{ marginTop: 14 }}>
                لون البانر
              </label>
              <div className={styles["color-grid"]}>
                {COLORS.map((color) => (
                  <div
                    key={color}
                    className={`color-sw ${safeCourse.color === color ? "sel" : ""}`}
                    style={{ background: color }}
                    onClick={() => handleChange("color", color)}
                  />
                ))}
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CourseHero;