import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import styles from "../../assets/css/style.module.css";

const SparkySection = () => {
  const { isAuthenticated } = useAuth();
  const sparkyPath = isAuthenticated ? "/sparky" : "/register";

  return (
    <section className={styles["sparky-section"]}>
      <motion.div
        className={styles["sparky-text"]}
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2>تعرّف على سباركي: رفيق التعلم</h2>
        <p>
          سباركي ليس مجرد روبوت محادثة. إنه مدرّس ذكي يتذكر ما يحب طفلك،
          ويكتشف نقاط الضعف، ويشرح المفاهيم المعقدة بطريقة بسيطة وممتعة للأطفال.
        </p>
        <ul className={styles["sparky-list"]}>
          <li><i className="fas fa-check-circle"></i> فلتر آمن للأطفال يعمل 24/7</li>
          <li><i className="fas fa-check-circle"></i> مساعدة في الواجبات خطوة بخطوة</li>
          <li><i className="fas fa-check-circle"></i> توصيات كورسات مخصصة</li>
        </ul>
        <Link to={sparkyPath} className="btn-gold">
          جرّب المساعد الذكي مجاناً
        </Link>
      </motion.div>

      <motion.div
        className={styles["chat-container"]}
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <div className={styles["chat-avatar"]}>
            <i className="fas fa-robot"></i>
          </div>
          <div>
            <strong>سباركي AI</strong><br />
            <small>متاح الآن</small>
          </div>
        </div>
        <div className="chat-bubble user-q">"ليه السما لونها أزرق؟"</div>
        <div className={styles["chat-bubble"]}>
          "سؤال رائع! تخيّل إن ضوء الشمس زي كيس ملبّس ملوّن..."
        </div>
      </motion.div>
    </section>
  );
};

export default SparkySection;
