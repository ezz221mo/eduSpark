import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import styles from "../../assets/css/style.module.css";

const statsData = [
  { value: "98%",    label: "نسبة الرضا",    icon: "fa-arrow-trend-up", color: "green" },
  { value: "5,000+", label: "شهادة صادرة",   icon: "fa-award",         color: "pink" },
  { value: "1000+",  label: "كورس تعليمي",   icon: "fa-book-open",     color: "purple" },
  { value: "20,000+",label: "طالب نشط",      icon: "fa-users",         color: "violet" },
];

const categoriesData = [
  { title: "التطوير الشخصي",       courses: "120 كورس متاح", icon: "fa-medal",        color: "green" },
  { title: "اللغات والأدب",         courses: "150 كورس متاح", icon: "fa-people-group", color: "pink" },
  { title: "البرمجة والتكنولوجيا", courses: "180 كورس متاح", icon: "fa-video",        color: "purple" },
  { title: "العلوم والرياضيات",    courses: "250 كورس متاح", icon: "fa-book",         color: "violet" },
];

const Stats = () => (
  <section className={styles["stats-section"]}>
    <motion.div
      className={styles["section-title"]}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2>أرقامنا تتحدث عنّا</h2>
      <p>انضم إلى مجتمعنا المتنامي من المتعلمين والمحترفين</p>
    </motion.div>

    <div className={styles["stats"]}>
      {statsData.map((item, i) => (
        <motion.div
          key={i}
          className={`stat-card ${item.color}`}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
        >
          <i className={`fa-solid ${item.icon} icon`}></i>
          <h2>{item.value}</h2>
          <p>{item.label}</p>
        </motion.div>
      ))}
    </div>

    <motion.div
      className={styles["section-title"]}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2>استكشف المجالات التعليمية</h2>
      <p>اختر من بين مجموعة واسعة من المجالات التعليمية المصممة لتلبية احتياجاتك</p>
    </motion.div>

    <div className={styles["categories"]}>
      {categoriesData.map((cat, i) => (
        <motion.div
          key={i}
          className={`category-card ${cat.color}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          whileHover={{ translateY: -4 }}
        >
          <Link to="/courses" style={{ textDecoration: "none", color: "inherit", display: "contents" }}>
            <i className={`fa-solid ${cat.icon} cat-icon`}></i>
            <h3>{cat.title}</h3>
            <span>{cat.courses}</span>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Stats;
