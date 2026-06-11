import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/style.module.css"

const SparkySection = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["sparky-section"]}>

      {/* Text Section */}
      <div className={styles["sparky-text"]}>
        <h2>تعرّف على سباركي: رفيق التعلم</h2>

        <p>
          سباركي ليس مجرد روبوت محادثة. إنه مدرّس ذكي يتذكر ما يحب طفلك،
          ويكتشف نقاط الضعف، ويشرح المفاهيم المعقدة بطريقة بسيطة وممتعة للأطفال.
        </p>

        <ul className={styles["sparky-list"]}>
          <li>
            <i className="fas fa-check-circle"></i> فلتر آمن للأطفال يعمل 24/7
          </li>
          <li>
            <i className="fas fa-check-circle"></i> مساعدة في الواجبات خطوة بخطوة
          </li>
          <li>
            <i className="fas fa-check-circle"></i> توصيات كورسات مخصصة
          </li>
        </ul>

        <button
          onClick={() => navigate("/Sparky")}
          className="btn-gold"
        >
          جرّب المساعد الذكي مجاناً
        </button>
      </div>

      {/* Chat Section */}
      <div className={styles["chat-container"]}>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "20px"
          }}
        >
          <div className={styles["chat-avatar"]}>
            <i className="fas fa-robot"></i>
          </div>

          <div>
            <strong>سباركي AI</strong>
            <br />
            <small>متاح الآن</small>
          </div>
        </div>

        <div className="chat-bubble user-q">
          "ليه السما لونها أزرق؟"
        </div>

        <div className={styles["chat-bubble"]}>
          "سؤال رائع! تخيّل إن ضوء الشمس زي كيس ملبّس ملوّن..."
        </div>

      </div>

    </section>
  );
};

export default SparkySection;