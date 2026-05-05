import React from "react";
import styles from "../../assets/css/courese-student.module.css";

export default function RightPanel({
  lecture,
  completedLectures,
  setCompletedLectures,
  showToast = () => {},
  triggerConfetti = () => {},
  navigatePrev = () => {},
  navigateNext = () => {}
}) {
  // حماية كاملة: التأكد أنه Set
  const safeCompletedLectures =
    completedLectures instanceof Set ? completedLectures : new Set();

  const isCompleted = safeCompletedLectures.has(lecture?.id);

  const toggleComplete = () => {
    const newSet = new Set(safeCompletedLectures);

    if (newSet.has(lecture?.id)) {
      newSet.delete(lecture?.id);
    } else {
      newSet.add(lecture?.id);
    }

    if (typeof setCompletedLectures === "function") {
      setCompletedLectures(newSet);
    }

    if (typeof showToast === "function") {
      showToast(
        newSet.has(lecture?.id)
          ? "✅ تم وضع علامة مكتمل!"
          : "↩️ تم وضع علامة غير مكتمل"
      );
    }

    if (newSet.has(lecture?.id)) {
      triggerConfetti?.();
    }
  };

  const progressPercent = Math.round(
    (safeCompletedLectures.size / 14) * 100
  );

  return (
    <div className={styles["right-panel"]}>
      
      {/* Progress Section */}
      <div className={styles["rp-section"]}>
        <div className={styles["rp-title"]}>📊 تقدّمي</div>

        <div className={styles["progress-ring-wrap"]}>
          <div className={styles["progress-ring"]}>
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle className={styles["ring-bg"]} cx="30" cy="30" r="26" />

              <circle
                className={styles["ring-fill"]}
                cx="30"
                cy="30"
                r="26"
                style={{
                  strokeDasharray: `${progressPercent} 100`
                }}
              />
            </svg>

            <div className={styles["ring-text"]}>
              {progressPercent}%
            </div>
          </div>

          <div className={styles["progress-stats"]}>
            <div className={styles["ps-item"]}>
              <span className={styles["ps-label"]}>مكتمل</span>
              <span className={styles["ps-val"]}>
                {safeCompletedLectures.size} / 14
              </span>
            </div>

            <div className={styles["ps-item"]}>
              <span className={styles["ps-label"]}>الوقت المُنفق</span>
              <span className={styles["ps-val"]}>56 دقيقة</span>
            </div>

            <div className={styles["ps-item"]}>
              <span className={styles["ps-label"]}>متوسط الاختبارات</span>
              <span
                className={styles["ps-val"]}
                style={{ color: "#22c55e" }}
              >
                88%
              </span>
            </div>

            <div className={styles["ps-item"]}>
              <span className={styles["ps-label"]}>السلسلة</span>
              <span
                className={styles["ps-val"]}
                style={{ color: "var(--warning)" }}
              >
                🔥 4 أيام
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Next Lectures */}
      <div className={styles["rp-section"]}>
        <div className={styles["rp-title"]}>⏭ التالي</div>

        {lecture?.nextLectures?.map((next, idx) => (
          <div
            key={idx}
            className={styles["next-up-item"]}
            onClick={() => next?.onClick?.()}
          >
            <div
              className={styles["nu-icon"]}
              style={{ background: next.bgColor }}
            >
              {next.icon}
            </div>

            <div>
              <div className={styles["nu-title"]}>{next.title}</div>
              <div className={styles["nu-meta"]}>{next.meta}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className={styles["rp-section"]}>
        <div className={styles["rp-title"]}>🏆 الإنجازات</div>

        {lecture?.achievements?.map((ach, idx) => (
          <div
            key={idx}
            className={`${styles["achievement-item"]} ${
              ach.locked ? styles["ach-locked"] : ""
            }`}
          >
            <div className={styles["ach-icon"]}>{ach.icon}</div>

            <div>
              <div className={styles["ach-title"]}>{ach.title}</div>
              <div className={styles["ach-desc"]}>{ach.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className={styles["nav-btn-row"]}>
        <button className={styles["nav-btn"]} onClick={navigatePrev}>
          ← السابق
        </button>

        <button
          className={`${styles["nav-btn"]} ${styles["primary"]}`}
          onClick={navigateNext}
        >
          التالي →
        </button>
      </div>
    </div>
  );
}