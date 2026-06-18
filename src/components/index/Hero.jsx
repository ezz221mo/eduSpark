import styles from "../../assets/css/style.module.css"

const Hero = () => {
  return (
    <section className={styles["hero"]}>
      <div className={styles["hero-content"]}>
        <span className={styles["ai-badge"]}>✨ تعلّم مدعوم بالذكاء الاصطناعي</span>
        <h1>
          طوّر مستقبل طفلك <span>بالذكاء الاصطناعي</span>
        </h1>
        <p>أول منصة تعليمية في العالم تنمو مع طفلك.</p>

        <div className={styles["hero-btns"]}>
          <button onClick={() => window.location.href = "/courses"} className="btn-main">
            ابدأ التعلم
          </button>

          <button onClick={() => window.location.href = "/sparky"} className="btn-outline">
            تحدث مع سباركي
          </button>
        </div>
      </div>

      <div className={styles["hero-image"]}>
        <img src="/images/2223.avif" alt="students" />
        <div className={styles["success-card"]}>
                <div className={styles["success-icon"]}>
                    <i className="fas fa-check"></i></div>
                <div>
                    <strong>أحسنت!</strong>
                    <p style={{ fontSize: "12px", color: "gray" }}>تم إنهاء الدرس</p>
                </div>
            </div>
      </div>
    </section>
  );
};

export default Hero;