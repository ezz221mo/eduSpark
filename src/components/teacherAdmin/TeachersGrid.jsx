import TeacherCard from "./TeacherCard";
import styles from "../../assets/css/teacherAdmin.module.css"
export default function TeachersGrid({ teachers }) {
  return (
    <div className={styles["teachers-grid"]} id="teachersGrid">
      {teachers.map((t) => (
        <TeacherCard key={t.id} teacher={t} />
      ))}
    </div>
  );
}