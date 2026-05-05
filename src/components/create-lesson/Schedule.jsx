import React, { useState } from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function Schedule({ course, update }) {
  const [sessions, setSessions] = useState([
    { date: "", start: "09:00", end: "10:00" },
  ]);

  const updateField = (key, value) => {
    update(key, value);
  };

  const addSession = () => {
    setSessions((prev) => [
      ...prev,
      { date: "", start: "09:00", end: "10:00" },
    ]);
  };

  const removeSession = (index) => {
    const updated = sessions.filter((_, i) => i !== index);
    setSessions(updated);
  };

  const updateSession = (index, key, value) => {
    const updated = [...sessions];
    updated[index][key] = value;
    setSessions(updated);
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>📅</div>
        <div>
          <h3>الجدول الزمني</h3>
          <p>تاريخ النشر وجلسات الكورس</p>
        </div>
      </div>

      <div className={styles["card-body"]}>
        {/* Publish Date */}
        <div className={styles["field-row"]}>
          <div className={styles["field"]}>
            <label>
              تاريخ النشر <span className={styles["req"]}>*</span>
            </label>

            <input
              type="date"
              onChange={(e) => updateField("publishDate", e.target.value)}
            />
          </div>

          <div className={styles["field"]}>
            <label>وقت النشر</label>
            <input
              type="time"
              defaultValue="09:00"
              onChange={(e) => updateField("publishTime", e.target.value)}
            />
          </div>
        </div>

        {/* Deadline */}
        <div className={styles["field-row"]}>
          <div className={styles["field"]}>
            <label>تاريخ الانتهاء / الموعد النهائي</label>
            <input
              type="date"
              onChange={(e) => updateField("deadline", e.target.value)}
            />
          </div>

          <div className={styles["field"]}>
            <label>الحد الأقصى للطلاب</label>
            <input
              type="number"
              placeholder="بلا حد"
              min="1"
              onChange={(e) =>
                updateField("maxStudents", e.target.value)
              }
            />
          </div>
        </div>

        {/* Sessions */}
        <div className={styles["field"]}>
          <label>الجلسات المباشرة</label>

          <div id="sessions">
            {sessions.map((session, index) => (
              <div className={styles["schedule-block"]} key={index}>
                <div className={styles["schedule-block-head"]}>
                  <span className={styles["schedule-block-title"]}>
                    📍 الجلسة {index + 1}
                  </span>

                  <button
                    type="button"
                    className={styles["remove-session"]}
                    onClick={() => removeSession(index)}
                  >
                    ×
                  </button>
                </div>

                <div className={styles["field-row-3"]}>
                  <div className={styles["field"]} style={{ margin: 0 }}>
                    <label>التاريخ</label>
                    <input
                      type="date"
                      value={session.date}
                      onChange={(e) =>
                        updateSession(index, "date", e.target.value)
                      }
                    />
                  </div>

                  <div className={styles["field"]} style={{ margin: 0 }}>
                    <label>البداية</label>
                    <input
                      type="time"
                      value={session.start}
                      onChange={(e) =>
                        updateSession(index, "start", e.target.value)
                      }
                    />
                  </div>

                  <div className={styles["field"]} style={{ margin: 0 }}>
                    <label>النهاية</label>
                    <input
                      type="time"
                      value={session.end}
                      onChange={(e) =>
                        updateSession(index, "end", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className={styles["add-session-btn"]}
            onClick={addSession}
          >
            ＋ إضافة جلسة
          </button>
        </div>
      </div>
    </div>
  );
}