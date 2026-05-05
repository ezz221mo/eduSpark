import { useNavigate } from "react-router-dom";
import ExpertCard from "./ExpertCard";
import styles from "../../assets/css/style.module.css"

const experts = [
  {
    name: "د. نور الدين",
    title: "مصمم جرافيك وصانع محتوى",
    rating: 4.9,
    courses: 15,
    students: 4820,
    image: "https://via.placeholder.com/300x200",
  },
  {
    name: "د. أحمد علي",
    title: "مطور برمجيات",
    rating: 4.7,
    courses: 12,
    students: 3200,
    image: "https://via.placeholder.com/300x200",
  },
  {
    name: "د. سارة محمد",
    title: "خبيرة تعليم",
    rating: 4.9,
    courses: 18,
    students: 5400,
    image: "https://via.placeholder.com/300x200",
  },
  {
    name: "د. خالد حسن",
    title: "مصمم UX/UI",
    rating: 4.8,
    courses: 10,
    students: 4100,
    image: "/image.png",
  },
];

const Experts = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["experts-section"]}>

      <h2>تعلّم من الخبراء</h2>

      <p className={styles["experts-subtitle"]}>
        معلمونا هم أفضل المتخصصين في مجالاتهم بخبرة عملية واسعة.
      </p>

      {/* Experts Grid */}
      <div className={styles["experts-grid"]}>
        {experts.map((expert, index) => (
          <ExpertCard key={index} expert={expert} />
        ))}
      </div>

      {/* Button */}
      <button
        className={styles["view-all-btn"]}
        onClick={() => navigate("/teachers")}
      >
        عرض جميع المعلمين
      </button>

    </section>
  );
};

export default Experts;