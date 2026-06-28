import { motion } from "framer-motion";
import StudentCard from "./StudentCard";
import s from "../../assets/css/home.module.css";

const students = [
  { name: "يوسف إبراهيم",   city: "الجيزة، مصر",       courses: 4, time: "منذ 6 ساعات",  image: "https://randomuser.me/api/portraits/men/32.jpg", colorClass: "studentPink" },
  { name: "علي محمد",        city: "الإسكندرية، مصر",   courses: 2, time: "منذ 4 ساعات",  image: "https://randomuser.me/api/portraits/men/45.jpg", colorClass: "studentPurple" },
  { name: "أحمد عبدالله",    city: "القاهرة، مصر",      courses: 3, time: "منذ ساعتين",   image: "https://randomuser.me/api/portraits/men/12.jpg", colorClass: "studentViolet" },
  { name: "محمود سعيد",      city: "أسيوط، مصر",        courses: 3, time: "منذ 12 ساعة", image: "https://randomuser.me/api/portraits/men/55.jpg", colorClass: "studentGray" },
  { name: "سيد حسن",         city: "طنطا، مصر",         courses: 2, time: "منذ 10 ساعات", image: "https://randomuser.me/api/portraits/men/68.jpg", colorClass: "studentYellow" },
  { name: "نور الدين خالد",  city: "المنصورة، مصر",     courses: 5, time: "منذ 8 ساعات",  image: "https://randomuser.me/api/portraits/men/76.jpg", colorClass: "studentLight" },
];

const Students = () => (
  <section className={s.studentsSection}>
    <div className={s.sectionHeader}>
      <motion.span
        className={s.sectionBadge}
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        🎓 مجتمعنا
      </motion.span>
      <motion.h2
        className={s.sectionTitle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        أحدث الطلاب المسجّلين
      </motion.h2>
      <motion.p
        className={s.sectionSubtitle}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        انضم لآلاف الطلاب الذين بدأوا رحلتهم التعليمية معنا اليوم
      </motion.p>
    </div>

    <div className={s.studentsGrid}>
      {students.map((student, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07, duration: 0.5 }}
        >
          <StudentCard student={student} />
        </motion.div>
      ))}
    </div>
  </section>
);

export default Students;
