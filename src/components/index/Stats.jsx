import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import s from "../../assets/css/home.module.css";

const statsData = [
  { value: "98%",     label: "نسبة الرضا",      icon: "fa-arrow-trend-up", colorClass: "statGreen" },
  { value: "5,000+",  label: "شهادة صادرة",     icon: "fa-award",          colorClass: "statPink" },
  { value: "1,000+",  label: "كورس تعليمي",     icon: "fa-book-open",      colorClass: "statPurple" },
  { value: "20,000+", label: "طالب نشط",         icon: "fa-users",          colorClass: "statViolet" },
];

const categoriesData = [
  { title: "التطوير الشخصي",        courses: "120 كورس", icon: "fa-medal",        colorClass: "catGreen" },
  { title: "اللغات والأدب",          courses: "150 كورس", icon: "fa-language",     colorClass: "catPink" },
  { title: "البرمجة والتكنولوجيا",  courses: "180 كورس", icon: "fa-laptop-code",  colorClass: "catPurple" },
  { title: "العلوم والرياضيات",     courses: "250 كورس", icon: "fa-flask",        colorClass: "catViolet" },
];

const Stats = () => (
  <section className={s.statsSection}>
    <div className={s.sectionHeader}>
      <motion.span
        className={s.sectionBadge}
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        📊 أرقامنا
      </motion.span>
      <motion.h2
        className={s.sectionTitle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        أرقامنا تتحدث عنّا
      </motion.h2>
      <motion.p
        className={s.sectionSubtitle}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        انضم إلى مجتمعنا المتنامي من المتعلمين والمحترفين حول العالم
      </motion.p>
    </div>

    <div className={s.statsGrid}>
      {statsData.map((item, i) => (
        <motion.div
          key={i}
          className={`${s.statCard} ${s[item.colorClass]}`}
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          whileHover={{ scale: 1.04 }}
        >
          <div className={s.statIcon}>
            <i className={`fa-solid ${item.icon}`}></i>
          </div>
          <div className={s.statValue}>{item.value}</div>
          <div className={s.statLabel}>{item.label}</div>
        </motion.div>
      ))}
    </div>

    <div className={s.sectionHeader} style={{ marginBottom: 32 }}>
      <motion.h2
        className={s.sectionTitle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        استكشف المجالات التعليمية
      </motion.h2>
      <motion.p
        className={s.sectionSubtitle}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        اختر من بين مجموعة واسعة من المجالات المصممة لتلبية كل احتياجاتك
      </motion.p>
    </div>

    <div className={s.categoriesGrid}>
      {categoriesData.map((cat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          whileHover={{ y: -6 }}
        >
          <Link to="/courses" className={`${s.categoryCard} ${s[cat.colorClass]}`}>
            <div className={s.catIcon}>
              <i className={`fa-solid ${cat.icon}`}></i>
            </div>
            <div className={s.categoryTitle}>{cat.title}</div>
            <div className={s.categoryCourses}>{cat.courses}</div>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Stats;
