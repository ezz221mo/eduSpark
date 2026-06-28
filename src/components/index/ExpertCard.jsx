import { useNavigate } from "react-router-dom";
import s from "./ExpertCard.module.css";

const ExpertCard = ({ expert }) => {
  const navigate = useNavigate();

  return (
    <div className={s.card} onClick={() => navigate("/teachers")}>
      <div className={s.ratingBadge}>
        {expert.rating} <i className="fas fa-star"></i>
      </div>

      <img src={expert.image} alt={expert.name} className={s.img} />

      <h3 className={s.name}>{expert.name}</h3>
      <span className={s.title}>{expert.title}</span>

      <div className={s.stats}>
        <span>
          <i className="fas fa-book-open"></i>
          {expert.courses} كورس
        </span>
        <span>
          <i className="fas fa-users"></i>
          {expert.students.toLocaleString()} طالب
        </span>
      </div>

      <button className={s.profileBtn}>عرض الملف الشخصي</button>
    </div>
  );
};

export default ExpertCard;
