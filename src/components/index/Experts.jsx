import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ExpertCard from "./ExpertCard";
import styles from "./Experts.module.css";

const experts = [
  { name: "د. نور الدين", title: "مصمم جرافيك وصانع محتوى", rating: 4.9, courses: 15, students: 4820, image: "https://i.pravatar.cc/300?img=12" },
  { name: "د. أحمد علي",  title: "مطور برمجيات",              rating: 4.7, courses: 12, students: 3200, image: "https://i.pravatar.cc/300?img=15" },
  { name: "د. علي محمد",  title: "خبيرة تعليم",               rating: 4.9, courses: 18, students: 5400, image: "https://i.pravatar.cc/300?img=20" },
  { name: "د. خالد حسن", title: "مصمم UX/UI",                 rating: 4.8, courses: 10, students: 4100, image: "https://i.pravatar.cc/300?img=25" },
];

const Experts = () => (
  <section className={styles.section}>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      تعلّم من الخبراء
    </motion.h2>

    <motion.p
      className={styles.subtitle}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      معلمونا هم أفضل المتخصصين في مجالاتهم بخبرة عملية واسعة.
    </motion.p>

    <div className={styles.grid}>
      {experts.map((expert, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
        >
          <ExpertCard expert={expert} />
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
    >
      <Link to="/teachers" className={styles.viewAllBtn}>
        عرض جميع المعلمين
      </Link>
    </motion.div>
  </section>
);

export default Experts;
