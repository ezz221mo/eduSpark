import StudentCard from "./StudentCard";
import styles from "../../assets/css/style.module.css"

const students = [
  {
    name: "يوسف إبراهيم",
    city: "الجيزة، مصر",
    courses: 4,
    time: "منذ 6 ساعات",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    color: "pink",
  },
  {
    name: "فاطمة محمد",
    city: "الإسكندرية، مصر",
    courses: 2,
    time: "منذ 4 ساعات",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    color: "purple",
  },
  {
    name: "أحمد عبدالله",
    city: "القاهرة، مصر",
    courses: 3,
    time: "منذ ساعتين",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    color: "violet",
  },
  {
    name: "محمود سعيد",
    city: "أسيوط، مصر",
    courses: 3,
    time: "منذ 12 ساعة",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    color: "gray",
  },
  {
    name: "سارة حسن",
    city: "طنطا، مصر",
    courses: 2,
    time: "منذ 10 ساعات",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    color: "yellow",
  },
  {
    name: "نور الدين خالد",
    city: "المنصورة، مصر",
    courses: 5,
    time: "منذ 8 ساعات",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    color: "light",
  },
];

const Students = () => {
  return (
    <section className={styles["students-section"]}>

      <div className={styles["section-title"]}>
        <h2>أحدث الطلاب المسجّلين</h2>
        <p>انضم لآلاف الطلاب الذين بدأوا رحلتهم التعليمية معنا اليوم</p>
      </div>

      <div className={styles["students-grid"]}>
        {students.map((student, index) => (
          <StudentCard key={index} student={student} />
        ))}
      </div>

    </section>
  );
};

export default Students;