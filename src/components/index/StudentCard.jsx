import s from "../../assets/css/home.module.css";

const StudentCard = ({ student }) => (
  <div className={`${s.studentCard} ${s[student.colorClass]}`}>
    <div className={s.cardTop}>
      <span className={s.onlineDot}></span>
      <div className={s.avatarWrap}>
        <img src={student.image} alt={student.name} className={s.avatarImg} />
        <span className={s.addBtn}>
          <i className="fa-solid fa-user-plus"></i>
        </span>
      </div>
    </div>

    <h3 className={s.studentName}>{student.name}</h3>

    <p className={s.studentMeta}>
      <i className="fa-solid fa-location-dot"></i>
      {student.city}
    </p>

    <p className={s.studentMeta}>
      <i className="fa-regular fa-book-open"></i>
      {student.courses} كورسات مسجّلة
    </p>

    <span className={s.studentTime}>
      <i className="fa-regular fa-clock"></i>
      {student.time}
    </span>
  </div>
);

export default StudentCard;
