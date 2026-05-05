import styles from "../../../assets/css/dashboard.module.css"

export default function DashboardTab() {
  return (
    <>
      {/* Welcome Section */}
      <div className={styles["welcome-section"]}>
        <div className={styles["welcome-header"]}>
          <div className={styles["welcome-text"]}>
            <h1>أهلاً بك، محمود! 👋</h1>
            <p className={styles["welcome-subtext"]}>أداؤك رائع، واصل!</p>
          </div>
        </div>

        {/* Stats */}
        <div className={styles["stats-row"]}>
          <div className={styles["stat-card"]}>
            <div className={styles["stat-icon"]}>⏱️</div>
            <div className={styles["stat-value"]}>12.5h</div>
            <div className={styles["stat-label"]}>وقت الدراسة</div>
          </div>

          <div className={styles["stat-card"]}>
            <div className={styles["stat-icon"]}>🏆</div>
            <div className={styles["stat-value"]}>8</div>
            <div className={styles["stat-label"]}>شارات محققة</div>
          </div>

          <div className={styles["stat-card"]}>
            <div className={styles["stat-icon"]}>🎯</div>
            <div className={styles["stat-value"]}>3</div>
            <div className={styles["stat-label"]}>نقاط نشطة</div>
          </div>
        </div>
      </div>

      {/* Learning Section */}
      <section>
        <h2 className={styles["section-title"]}>واصل التعلم</h2>

        <div className={styles["learning-card"]}>
          <div className={styles["lesson-content"]}>
            <img
              src="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=300&fit=crop"
              alt="درس"
              className={styles["lesson-image"]}
            />

            <div className={styles["lesson-info"]}>
              <span className={styles["next-lesson-badge"]}>🔔 الدرس التالي</span>

              <h3 className={styles["lesson-title"]}>
                استكشاف الفضاء: الكوكب الأحمر
              </h3>

              <p className={styles["lesson-subtitle"]}>
                الدرس 4 من 12: الجاذبية والمركبات الجوّالة
              </p>

              <div className={styles["progress-bar-container"]}>
                <div className={styles["progress-bar"]}>
                  <div className={styles["progress-fill"]} style={{ width: "45%" }} />
                </div>
                <span className={styles["progress-percentage"]}>45%</span>
              </div>

              <button className={styles["btn-resume"]}>
                ▶️ استكمال الدرس
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Suggestions */}
      <section className={styles["suggestions-section"]}>
        <div className={styles["suggestions-header"]}>
          <h2 className={styles["section-title"]}>✨ اقتراحات سباركي</h2>
        </div>

        <div className={styles["suggestions-grid"]}>
          <div className={styles["suggestion-card"]}>
            <h3 className={styles["suggestion-title"]}>تحدٍّ سريع</h3>
            <p className={styles["suggestion-text"]}>
              أداؤك في العلوم رائع! هل تريد خوض اختبار لمدة 5 دقائق؟
            </p>
            <div className={styles["suggestion-action"]}>هيا نبدأ! ←</div>
          </div>

          <div className={styles["suggestion-card"]}>
            <h3 className={styles["suggestion-title"]}>مراجعة موضوع</h3>
            <p className={styles["suggestion-text"]}>
              هل نقضي 10 دقائق في مراجعة الضرب؟
            </p>
            <div className={styles["suggestion-action"]}>نعم، ساعدني ☑️</div>
          </div>
        </div>
      </section>
    </>
  );
}