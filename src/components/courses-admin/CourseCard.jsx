import "../../assets/css/courses-admin.module.css";
const sbMap = {
  'منشورة':'<span className="status-badge sb-active">منشورة</span>',
  'مسودة':'<span className="status-badge sb-draft">مسودة</span>',
  'معلّقة':'<span className="status-badge sb-pending">معلّقة</span>',
};

const CourseCard = ({ course }) => (
  <div className="course-card" style={{animationDelay:`0s`}}>
    <div className="cc-thumb" style={{background:course.bg}} dangerouslySetInnerHTML={{__html:`${course.emoji}<div className="cc-status">${sbMap[course.status]}</div>`}}></div>
    <div className="cc-body">
      <div className="cc-subject">{course.subject}</div>
      <div className="cc-title">{course.title}</div>
      <div className="cc-teacher">👨‍🏫 {course.teacher}</div>
      <div className="cc-meta">
        <div className="cc-meta-item">👥 {course.students} طالب</div>
        <div className="cc-meta-item">📹 {course.lessons} درس</div>
        {course.rating ? <div className="cc-rating">★ {course.rating}</div> : null}
      </div>
      <div className="cc-actions">
        <button className="cc-btn">عرض</button>
        <button className="cc-btn">تعديل</button>
        <button className="cc-btn danger">إيقاف</button>
      </div>
    </div>
  </div>
);

export default CourseCard;