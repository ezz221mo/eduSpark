import React from "react";
import styles from "../../assets/css/create-lesson.module.css"
export default function BasicInfo({ course, update }) {
  const handleChange = (key) => (e) => {
    update(key, e.target.value);
  };

  const setDifficulty = (value) => {
    update("difficulty", value);
  };

  const addTag = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      const newTags = [...(course.tags || []), e.target.value.trim()];
      update("tags", newTags);
      e.target.value = "";
    }
  };

  const removeTag = (tag) => {
    const newTags = course.tags.filter((t) => t !== tag);
    update("tags", newTags);
  };

  return (
    <div className={styles["card"]}>

      {/* HEADER */}
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>📋</div>
        <div>
          <h3>المعلومات الأساسية</h3>
          <p>اسم الكورس والتفاصيل الجوهرية</p>
        </div>
      </div>

      <div className={styles["card-body"]}>

        {/* TITLE */}
        <div className={styles["field"]}>
          <label>عنوان الكورس *</label>
          <input
            type="text"
            placeholder="مثال: Python للمبتدئين — من الصفر للاحتراف"
            value={course.title}
            onChange={handleChange("title")}
          />
          <div className="field-meta">
            <span>{course.title.length} / 80</span>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="field">
          <label>وصف مختصر *</label>
          <textarea
            rows="4"
            placeholder="ما الذي سيتعلمه الطالب؟ ولماذا يختار هذا الكورس؟"
            value={course.desc}
            onChange={handleChange("desc")}
          />
          <div className={styles["field-meta"]}>
            <span>{course.desc.length} / 500</span>
          </div>
        </div>

        {/* SUBJECT + GRADE */}
        <div className={styles["field-row"]}>

          <div className={styles["field"]}>
            <label>التخصص / المادة *</label>
            <select
              value={course.subject}
              onChange={handleChange("subject")}
            >
              <option value="">اختر التخصص...</option>
              <option>البرمجة والتكنولوجيا</option>
              <option>الرياضيات والعلوم</option>
              <option>اللغات والأدب</option>
              <option>التطوير الشخصي</option>
              <option>تصميم الجرافيك</option>
              <option>الذكاء الاصطناعي</option>
              <option>إدارة الأعمال</option>
              <option>التربية وعلم النفس</option>
              <option>الفنون والموسيقى</option>
              <option>الرياضة والصحة</option>
            </select>
          </div>

          <div className={styles["field"]}>
            <label>المرحلة الدراسية *</label>
            <select
              value={course.grade}
              onChange={handleChange("grade")}
            >
              <option value="">اختر المرحلة...</option>
              <option>الصف 1–2 ابتدائي</option>
              <option>الصف 3–4 ابتدائي</option>
              <option>الصف 5–6 ابتدائي</option>
              <option>إعدادي (7–9)</option>
              <option>ثانوي (10–12)</option>
              <option>جامعي</option>
              <option>جميع الأعمار</option>
            </select>
          </div>

        </div>

        {/* TYPE + DURATION */}
        <div className={styles["field-row"]}>

          <div className={styles["field"]}>
            <label>نوع الكورس</label>
            <select
              value={course.type}
              onChange={handleChange("type")}
            >
              <option>فيديو مسجّل</option>
              <option>جلسة مباشرة</option>
              <option>مقروء / نصوص</option>
              <option>اختبارات تفاعلية</option>
              <option>مشروع تطبيقي</option>
              <option>مختلط</option>
            </select>
          </div>

          <div className={styles["field"]}>
            <label>المدة (ساعة)</label>
            <input
              type="number"
              value={course.duration}
              onChange={handleChange("duration")}
              min="1"
              max="500"
            />
          </div>

        </div>

        {/* DIFFICULTY */}
        <div className={styles["field"]}>
          <label>مستوى الصعوبة</label>

          <div className="diff-group">
            {[
              "مبتدئ",
              "متوسط",
              "متقدم",
              "جميع المستويات"
            ].map((item) => (
              <div
                key={item}
                className={`diff-pill ${
                  course.difficulty === item ? "selected" : ""
                }`}
                onClick={() => setDifficulty(item)}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* LANGUAGE */}
        <div className={styles["field"]}>
          <label>لغة التدريس</label>
          <select
            value={course.lang}
            onChange={handleChange("lang")}
          >
            <option>العربية</option>
            <option>الإنجليزية</option>
            <option>عربي / إنجليزي</option>
            <option>الفرنسية</option>
          </select>
        </div>

        {/* TAGS */}
        <div className={styles["field"]}>
          <label>الوسوم (Tags)</label>

          <div className={styles["tags-wrap"]}>

            {(course.tags || []).map((tag) => (
              <div className={styles["tag-chip"]} key={tag}>
                {tag}
                <button onClick={() => removeTag(tag)}>×</button>
              </div>
            ))}

            <input
              type="text"
              className="tag-input"
              placeholder="أضف وسماً + Enter"
              onKeyDown={addTag}
            />

          </div>
        </div>

      </div>
    </div>
  );
}