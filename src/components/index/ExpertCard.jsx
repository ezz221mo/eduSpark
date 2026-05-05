import "../../assets/css/style.module.css"
const ExpertCard = ({ expert }) => {
  return (
    <div className="expert-card">

      {/* Rating */}
      <div className="rating-badge">
        {expert.rating} <i className="fas fa-star"></i>
      </div>

      {/* Image */}
      <img
        src={expert.image}
        alt={expert.name}
        className="expert-img"
      />

      {/* Name */}
      <h3>{expert.name}</h3>

      {/* Title */}
      <span className="expert-title">
        {expert.title}
      </span>

      {/* Stats */}
      <div className="expert-stats">
        <span>
          <i className="fas fa-book-open"></i>
          {expert.courses} كورس
        </span>

        <span>
          <i className="fas fa-users"></i>
          {expert.students.toLocaleString()}
        </span>
      </div>

      {/* Button */}
      <button className="view-profile-btn">
        عرض الملف الشخصي
      </button>

    </div>
  );
};

export default ExpertCard;