import { motion } from "framer-motion";
import styles from "../../assets/css/style.module.css";

const features = [
  { icon: "fa-clock",   title: "دروس قصيرة",     text: "مدة الدروس من 2 إلى 5 دقائق فقط. لا مقاطع طويلة.", color: "blue" },
  { icon: "fa-play",    title: "تعلّم بالتطبيق",   text: "مهام بسيطة بعد كل درس تساعدك على التذكر بشكل أفضل.", color: "green" },
  { icon: "fa-heart",   title: "بلا ضغوط",         text: "لا درجات. لا امتحانات. خذ الوقت الذي تحتاجه.", color: "orange" },
  { icon: "fa-brain",   title: "ذكاء اصطناعي",     text: "مناهج تتكيف مع وتيرة تعلّم طفلك تلقائياً.", color: "green" },
  { icon: "fa-users",   title: "معلمون متميزون",   text: "مدرّسون من أفضل المؤسسات التعليمية في العالم.", color: "blue" },
  { icon: "fa-trophy",  title: "تقدّم ممتع",        text: "حافظ على دافعية أطفالك بالشارات والمكافآت والمسارات.", color: "orange" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" } }),
};

const Features = () => {
  return (
    <section className={styles["why-section"]}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        لماذا تختارنا؟
      </motion.h2>
      <motion.p
        className={styles["subtitle"]}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        نؤمن بأن الجميع يستطيع التعلم. نحن فقط نغيّر طريقة التعليم.
      </motion.p>

      <div className={styles["features-grid"]}>
        {features.map((f, i) => (
          <motion.div
            key={i}
            className={styles["feature-card"]}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ translateY: -6, boxShadow: "0 12px 30px rgba(137,176,132,0.2)" }}
          >
            <div className={`icon-box ${f.color}`}>
              <i className={`fas ${f.icon}`}></i>
            </div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
