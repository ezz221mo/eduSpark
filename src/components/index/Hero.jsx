import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import s from "../../assets/css/home.module.css";

const Hero = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section className={s.hero}>
      <motion.div
        className={s.heroContent}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.span
          className={s.aiBadge}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          ✨ تعلّم مدعوم بالذكاء الاصطناعي
        </motion.span>

        <motion.h1
          className={s.heroTitle}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          طوّر مستقبل طفلك{" "}
          <span className={s.heroTitleAccent}>بالذكاء الاصطناعي</span>
        </motion.h1>

        <motion.p
          className={s.heroSubtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.55 }}
        >
          أول منصة تعليمية في العالم تنمو مع طفلك وتتكيّف مع أسلوبه في التعلم.
        </motion.p>

        <motion.div
          className={s.heroButtons}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Link to="/courses" className={s.btnPrimary}>
            ابدأ التعلم الآن
          </Link>
          <Link
            to={isAuthenticated ? "/sparky" : "/register"}
            className={s.btnSecondary}
          >
            <i className="fas fa-robot"></i> تحدث مع سباركي
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className={s.heroImage}
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.75, ease: "easeOut" }}
      >
        <img src="/images/2223.avif" alt="طلاب يتعلمون" className={s.heroImg} />

        <motion.div
          className={s.successCard}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.5, type: "spring", stiffness: 200 }}
        >
          <div className={s.successIcon}>
            <i className="fas fa-check"></i>
          </div>
          <div className={s.successText}>
            <strong>أحسنت!</strong>
            <span>تم إنهاء الدرس بنجاح</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
