import TeacherCard from "./TeacherCard";
import styles from "../../assets/css/style.module.css"
export default function TeachersGrid({ teachers, onView }) {
  return (
    <div className={styles["teachers-grid"]} id="teachersGrid">
      {teachers.map((teacher) => (
        <TeacherCard
          key={teacher.name}
          teacher={teacher}
          onView={onView}
        />
      ))}
    </div>
  );
}