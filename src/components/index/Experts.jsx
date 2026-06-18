import { useNavigate } from "react-router-dom";
import ExpertCard from "./ExpertCard";
import styles from "./Experts.module.css";

const experts = [
  {
    name: "د. نور الدين",
    title: "مصمم جرافيك وصانع محتوى",
    rating: 4.9,
    courses: 15,
    students: 4820,
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    name: "د. أحمد علي",
    title: "مطور برمجيات",
    rating: 4.7,
    courses: 12,
    students: 3200,
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    name: "د. علي محمد",
    title: "خبيرة تعليم",
    rating: 4.9,
    courses: 18,
    students: 5400,
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    name: "د. خالد حسن",
    title: "مصمم UX/UI",
    rating: 4.8,
    courses: 10,
    students: 4100,
    image: "https://i.pravatar.cc/300?img=12",
  },
];

const Experts = () => {
  const navigate = useNavigate();

  return (
    <section className={styles.section}>

      <h2>تعلّم من الخبراء</h2>

      <p className={styles.subtitle}>
        معلمونا هم أفضل المتخصصين في مجالاتهم بخبرة عملية واسعة.
      </p>

      {/* Experts Grid */}
      <div className={styles.grid}>
        {experts.map((expert, index) => (
          <ExpertCard key={index} expert={expert} />
        ))}
      </div>

      {/* Button */}
      <button
        className={styles.viewAllBtn}
        onClick={() => navigate("/teachers")}
      >
        عرض جميع المعلمين
      </button>

    </section>
  );
};

export default Experts;