import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import styles from "../../assets/css/style.module.css";

const Hero = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section className={styles["hero"]}>
      <motion.div
        className={styles["hero-content"]}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.span
          className={styles["ai-badge"]}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          ✨ تعلّم مدعوم بالذكاء الاصطناعي
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          طوّر مستقبل طفلك <span>بالذكاء الاصطناعي</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          أول منصة تعليمية في العالم تنمو مع طفلك.
        </motion.p>

        <motion.div
          className={styles["hero-btns"]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Link to="/courses" className="btn-main">ابدأ التعلم</Link>
          {isAuthenticated ? (
            <Link to="/sparky" className="btn-outline">تحدث مع سباركي</Link>
          ) : (
            <Link to="/register" className="btn-outline">تحدث مع سباركي</Link>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        className={styles["hero-image"]}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
      >
        <img src="/images/2223.avif" alt="students" />
        <motion.div
          className={styles["success-card"]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <div className={styles["success-icon"]}>
            <i className="fas fa-check"></i>
          </div>
          <div>
            <strong>أحسنت!</strong>
            <p style={{ fontSize: "12px", color: "gray" }}>تم إنهاء الدرس</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
