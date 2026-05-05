import { useState } from "react";
import styles from "../../assets/css/courses-teacher.module.css"

export default function CreateCourseModal({ onClose, onCreate }) {

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("science");
  const [desc, setDesc] = useState("");

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className={styles["modal"]} onClick={(e) => e.stopPropagation()}>

        <div className={styles["modal-header"]}>
          <span className={styles["modal-title"]}>📚 إنشاء كورس جديد</span>

          <button className={styles["modal-close"]} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles["modal-body"]}>

          {/* Name */}
          <div className={styles["modal-field"]}>
            <label className={styles["modal-label"]}>اسم الكورس</label>
            <input
              className="modal-input"
              placeholder="مثال: أحياء متقدمة"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Subject */}
          <div className={styles["modal-field"]}>
            <label className={styles["modal-label"]}>المادة</label>

            <select
              className={styles["modal-select"]}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="science">العلوم</option>
              <option value="math">الرياضيات</option>
              <option value="english">الإنجليزية</option>
              <option value="art">الفنون</option>
            </select>
          </div>

          {/* Grade */}
          <div className={styles["modal-field"]}>
            <label className={styles["modal-label"]}>الفصل / المرحلة</label>

            <select className={styles["modal-select"]}>
              <option>الصف السابع أ</option>
              <option>الصف السابع ب</option>
              <option>الصف الثامن أ</option>
              <option>الصف الثامن ب</option>
            </select>
          </div>

          {/* Description */}
          <div className={styles["modal-field"]}>
            <label className={styles["modal-label"]}>الوصف</label>

            <textarea
              className={styles["modal-textarea"]}
              placeholder="وصف الكورس..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className={styles["modal-footer"]}>
            <button
              className={styles["btn-submit"]}
              onClick={() => onCreate(name, subject, desc)}
            >
              إنشاء الكورس
            </button>

            <button className={styles["btn-cancel"]} onClick={onClose}>
              إلغاء
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}