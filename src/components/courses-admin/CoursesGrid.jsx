import CourseCard from "./CourseCard";
import styles from "../../assets/css/courses-admin.module.css";

const courses = [
  {emoji:'🔢',title:'رياضيات متقدمة - الجبر والهندسة',subject:'رياضيات',teacher:'أ. محمد أندرسون',students:340,lessons:24,rating:4.9,status:'منشورة',bg:'#e0e7ff'},
  {emoji:'🔬',title:'علوم الأحياء للصف العاشر',subject:'علوم',teacher:'أ. سارة جونسون',students:215,lessons:18,rating:4.7,status:'منشورة',bg:'#eef3ee'},
  {emoji:'📖',title:'اللغة العربية - قواعد وإملاء',subject:'لغة عربية',teacher:'أ. كريم نصر',students:480,lessons:30,rating:4.8,status:'منشورة',bg:'#fef3c7'},
  {emoji:'🌍',title:'الجغرافيا والبيئة',subject:'جغرافيا',teacher:'أ. هدى رمضان',students:210,lessons:20,rating:4.7,status:'منشورة',bg:'#ede9fe'},
  {emoji:'⚡',title:'الفيزياء التطبيقية',subject:'فيزياء',teacher:'أ. وليد حسام',students:265,lessons:22,rating:4.4,status:'مسودة',bg:'#d1fae5'},
  {emoji:'🧪',title:'الكيمياء العضوية',subject:'كيمياء',teacher:'أ. منى عبدالله',students:0,lessons:15,rating:0,status:'معلّقة',bg:'#fce7f3'},
  {emoji:'🇬🇧',title:'اللغة الإنجليزية المتقدمة',subject:'لغة إنجليزية',teacher:'أ. نادية العلي',students:290,lessons:28,rating:4.6,status:'منشورة',bg:'#e0f2fe'},
  {emoji:'📜',title:'التاريخ الإسلامي',subject:'تاريخ',teacher:'أ. طارق محمود',students:0,lessons:16,rating:0,status:'مسودة',bg:'#fef9c3'},
];

const CoursesGrid = () => (
  <div className={styles["courses-grid"]}>
    {courses.map((c,i) => <CourseCard key={i} course={c} />)}
  </div>
);

export default CoursesGrid;