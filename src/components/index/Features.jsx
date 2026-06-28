import { motion } from "framer-motion";
import s from "../../assets/css/home.module.css";

const features = [
  { icon: "fa-clock",   title: "دروس قصيرة",      text: "مدة الدروس من 2 إلى 5 دقائق فقط. لا مقاطع طويلة، لا وقت ضائع.", color: "iconBlue" },
  { icon: "fa-play",    title: "تعلّم بالتطبيق",    text: "مهام بسيطة بعد كل درس تساعدك على التذكر وتعزيز الفهم.", color: "iconGreen" },
  { icon: "fa-heart",   title: "بلا ضغوط",          text: "لا درجات. لا امتحانات. خذ الوقت الذي تحتاجه بدون ضغط.", color: "iconOrange" },
  { icon: "fa-brain",   title: "ذكاء اصطناعي",      text: "مناهج تتكيف تلقائياً مع وتيرة تعلّم طفلك الفريدة.", color: "iconBlue" },
  { icon: "fa-users",   title: "معلمون متميزون",    text: "مدرّسون مختارون من أفضل المؤسسات التعليمية في العالم.", color: "iconGreen" },
  { icon: "fa-trophy",  title: "تقدّم ممتع",         text: "شارات ومكافآت ومسارات تعليمية تحافظ على دافعية طفلك.", color: "iconOrange" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const Features = () => (
  <section className={s.featuresSection}>
    <div className={s.sectionHeader}>
      <motion.span
        className={s.sectionBadge}
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        ⭐ لماذا ZED؟
      </motion.span>
      <motion.h2
        className={s.sectionTitle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        تعليم مختلف. نتائج حقيقية.
      </motion.h2>
      <motion.p
        className={s.sectionSubtitle}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        نؤمن بأن الجميع يستطيع التعلم. نحن فقط نغيّر طريقة التعليم.
      </motion.p>
    </div>

    <div className={s.featuresGrid}>
      {features.map((f, i) => (
        <motion.div
          key={i}
          className={s.featureCard}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
        >
          <div className={`${s.featureIconBox} ${s[f.color]}`}>
            <i className={`fas ${f.icon}`}></i>
          </div>
          <h3 className={s.featureTitle}>{f.title}</h3>
          <p className={s.featureText}>{f.text}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Features;
