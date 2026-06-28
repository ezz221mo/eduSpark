import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import s from "../../assets/css/home.module.css";

const SparkySection = () => {
  const { isAuthenticated } = useAuth();
  const sparkyPath = isAuthenticated ? "/sparky" : "/register";

  return (
    <section>
      <motion.div
        className={s.sparkySection}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className={s.sparkyContent}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2 className={s.sparkyTitle}>تعرّف على سباركي: رفيق التعلم الذكي</h2>
          <p className={s.sparkySubtitle}>
            سباركي ليس مجرد روبوت محادثة. إنه مدرّس ذكي يتذكر ما يحب طفلك،
            ويكتشف نقاط الضعف، ويشرح المفاهيم المعقدة بطريقة بسيطة وممتعة.
          </p>
          <ul className={s.sparkyList}>
            <li className={s.sparkyListItem}>
              <i className="fas fa-check-circle"></i> فلتر آمن للأطفال يعمل 24/7
            </li>
            <li className={s.sparkyListItem}>
              <i className="fas fa-check-circle"></i> مساعدة في الواجبات خطوة بخطوة
            </li>
            <li className={s.sparkyListItem}>
              <i className="fas fa-check-circle"></i> توصيات كورسات مخصصة لكل طفل
            </li>
          </ul>
          <Link to={sparkyPath} className={s.btnGold}>
            <i className="fas fa-robot"></i> جرّب المساعد الذكي مجاناً
          </Link>
        </motion.div>

        <motion.div
          className={s.chatBox}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <div className={s.chatHeader}>
            <div className={s.chatAvatar}>
              <i className="fas fa-robot"></i>
            </div>
            <div>
              <div className={s.chatName}>سباركي AI</div>
              <div className={s.chatStatus}>
                <span className={s.chatStatusDot}></span> متاح الآن
              </div>
            </div>
          </div>

          <div className={s.chatBubbleUser}>"ليه السما لونها أزرق؟"</div>
          <div className={s.chatBubbleBot}>
            "سؤال رائع! تخيّل إن ضوء الشمس زي كيس ملبّس ملوّن بكل الألوان..."
          </div>
          <div className={s.chatBubbleUser}>"وبعدين؟ 👀"</div>
          <div className={s.chatBubbleBot}>
            "الهواء يكسر الضوء ده لألوان، واللون الأزرق بيتشتت أكتر من غيره فنشوفه في السما!"
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SparkySection;
