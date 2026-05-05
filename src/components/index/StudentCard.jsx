import "../../assets/css/style.module.css"

const StudentCard = ({ student }) => {
  return (
    <div className={`student-card ${student.color}`}>

      <div className="card-top">
        <span className="dot"></span>

        <div className="avatar">
          <img src={student.image} alt={student.name} />

          <span className="add">
            <i className="fa-solid fa-user-plus"></i>
          </span>
        </div>
      </div>

      <h3>{student.name}</h3>

      <p className="location">
        <i className="fa-solid fa-location-dot"></i>
        {student.city}
      </p>

      <p className="courses">
        <i className="fa-regular fa-book-open"></i>
        {student.courses} كورسات
      </p>

      <span className="time">{student.time}</span>

    </div>
  );
};

export default StudentCard;