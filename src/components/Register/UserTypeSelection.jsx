import styles from "../../assets/css/regestir.module.css"

const types = [
  {
    type: "student",
    icon: "fa-user-graduate",
    title: "طالب",
    desc: "ابدأ التعلم واكتشف مسارك",
  },
  {
    type: "teacher",
    icon: "fa-chalkboard-teacher",
    title: "معلم",
    desc: "شارك خبرتك مع الآخرين",
  },
  {
    type: "parent",
    icon: "fa-users",
    title: "ولي أمر",
    desc: "تابع تقدم أبنائك الدراسي",
  },
];

export default function UserTypeSelection({ setUserType }) {
  return (
    <div className="user-type-selection" id="userTypeSelection">
      {types.map((t) => (
        <div key={t.type} className={styles["type-card"]}>
          <div className={styles["type-icon"]}>
            <i className={`fas ${t.icon}`}></i>
          </div>

          <h3>{t.title}</h3>
          <p>{t.desc}</p>

          <button
            className={styles["select-type-btn"]}
            onClick={() => setUserType(t.type)}
          >
            اختر
          </button>
        </div>
      ))}
    </div>
  );
}