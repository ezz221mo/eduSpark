import styles from "../../assets/css/course-builder.module.css"

export default function RightPanel() {
  return (
    <div className={styles["right-panel"]}>
      
      {/* Progress */}
      <div className={styles["progress-card"]}>
        <h4>📊 اكتمال المنهج</h4>

        <div className={styles["progress-item"]}>
          <div className={styles["progress-label"]}>
            <span>الدروس المكتملة</span>
            <span>0%</span>
          </div>
          <div className={styles["progress-bar"]}>
            <div className={styles["progress-fill"]} style={{ width: "0%" }}></div>
          </div>
        </div>

        <div className={styles["progress-item"]}>
          <div className={styles["progress-label"]}>
            <span>الأقسام</span>
            <span>0%</span>
          </div>
          <div className={styles["progress-bar"]}>
            <div 
              className={styles["progress-fill"]}
              style={{ width: "0%", background: "linear-gradient(90deg,var(--accent),#c98a55)" }}
            ></div>
          </div>
        </div>

        <div className={styles["progress-item"]}>
          <div className={styles["progress-label"]}>
            <span>المحتوى المجاني</span>
            <span>0%</span>
          </div>
          <div className={styles["progress-bar"]}>
            <div 
              className={styles["progress-fill"]} 
              style={{ width: "0%", background: "linear-gradient(90deg,var(--info),#2563eb)" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className={styles["legend-card"]}>
        <h4>🗂️ أنواع الدروس</h4>
        <div className={styles["legend-row"]}><div className="legend-icon ltype-video"><i className="fas fa-play"></i></div> فيديو مسجّل</div>
        <div className={styles["legend-row"]}><div className="legend-icon ltype-live"><i className="fas fa-broadcast-tower"></i></div> جلسة مباشرة</div>
        <div className={styles["legend-row"]}><div className="legend-icon ltype-text"><i className="fas fa-file-alt"></i></div> نص / مقالة</div>
        <div className={styles["legend-row"]}><div className="legend-icon ltype-quiz"><i className="fas fa-question-circle"></i></div> اختبار / كويز</div>
        <div className={styles["legend-row"]}><div className="legend-icon ltype-task"><i className="fas fa-tasks"></i></div> مهمة / مشروع</div>
        <div className={styles["legend-row"]}><div className="legend-icon ltype-file"><i className="fas fa-paperclip"></i></div> ملف / مرفق</div>
      </div>

      {/* Tips */}
      <div className={styles["tip-card"]}>
        <div className={styles["tip-card-head"]}>
          <span style={{ fontSize: "20px" }}>💡</span>
          <div><h3>نصائح المنهج</h3></div>
        </div>
        <div className={styles["tip-card-body"]}>
          <div className={styles["tip-item"]}><i className="fas fa-check-circle"></i> ابدأ بقسم تمهيدي مجاني لجذب الطلاب</div>
          <div className={styles["tip-item"]}><i className="fas fa-check-circle"></i> كل قسم يُفضّل أن يحتوي 4–8 دروس</div>
          <div className={styles["tip-item"]}><i className="fas fa-check-circle"></i> ضع اختباراً بعد كل قسم لتثبيت المعلومة</div>
          <div className={styles["tip-item"]}><i className="fas fa-check-circle"></i> الدروس القصيرة (5–15 دق) أفضل للتفاعل</div>
          <div className={styles["tip-item"]}><i className="fas fa-check-circle"></i> اسحب الأقسام والدروس لإعادة ترتيبها</div>
        </div>
      </div>

    </div>
  );
}