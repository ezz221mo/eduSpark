import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ExpertCard from "./ExpertCard";
import s from "./Experts.module.css";

const experts = [
  { name: "د. نور الدين",  title: "مصمم جرافيك وصانع محتوى", rating: 4.9, courses: 15, students: 4820, image: "https://i.pravatar.cc/300?img=11" },
  { name: "د. أحمد علي",   title: "مطور برمجيات ومهندس",     rating: 4.7, courses: 12, students: 3200, image: "https://i.pravatar.cc/300?img=15" },
  { name: "د. سارة محمد",  title: "خبيرة تعليم وتطوير",      rating: 4.9, courses: 18, students: 5400, image: "https://i.pravatar.cc/300?img=47" },
  { name: "د. خالد حسن",  title: "مصمم UX/UI ومبدع",        rating: 4.8, courses: 10, students: 4100, image: "https://i.pravatar.cc/300?img=25" },
];

const Experts = () => (
  <section className={s.section}>
    <motion.span
      className={s.badge}
      initial={{ opacity: 0, y: -10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      👨‍🏫 المعلمون
    </motion.span>

    <motion.h2
      className={s.title}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1, duration: 0.5 }}
    >
      تعلّم من الخبراء
    </motion.h2>

    <motion.p
      className={s.subtitle}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      معلمونا مختارون من أفضل 1% من المتقدمين — خبراء في مجالاتهم ومرشدون يهتمون بنمو طفلك.
    </motion.p>

    <div className={s.grid}>
      {experts.map((expert, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
        >
          <ExpertCard expert={expert} />
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <Link to="/teachers" className={s.viewAllBtn}>
        <i className="fas fa-users"></i> عرض جميع المعلمين
      </Link>
    </motion.div>
  </section>
);

export default Experts;
