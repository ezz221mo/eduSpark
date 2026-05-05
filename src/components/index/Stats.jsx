import styles from "../../assets/css/style.module.css"

const statsData = [
  {
    value: "98%",
    label: "نسبة الرضا",
    icon: "fa-arrow-trend-up",
    color: "green",
  },
  {
    value: "5,000+",
    label: "شهادة صادرة",
    icon: "fa-award",
    color: "pink",
  },
  {
    value: "1000+",
    label: "كورس تعليمي",
    icon: "fa-book-open",
    color: "purple",
  },
  {
    value: "20,000+",
    label: "طالب نشط",
    icon: "fa-users",
    color: "violet",
  },
];

const categoriesData = [
  {
    title: "التطوير الشخصي",
    courses: "120 كورس متاح",
    icon: "fa-medal",
    color: "green",
  },
  {
    title: "اللغات والأدب",
    courses: "150 كورس متاح",
    icon: "fa-people-group",
    color: "pink",
  },
  {
    title: "البرمجة والتكنولوجيا",
    courses: "180 كورس متاح",
    icon: "fa-video",
    color: "purple",
  },
  {
    title: "العلوم والرياضيات",
    courses: "250 كورس متاح",
    icon: "fa-book",
    color: "violet",
  },
];

const Stats = () => {
  return (
    <section className={styles["stats-section"]}>

      {/* Stats Title */}
      <div className={styles["section-title"]}>
        <h2>أرقامنا تتحدث عنّا</h2>
        <p>انضم إلى مجتمعنا المتنامي من المتعلمين والمحترفين</p>
      </div>

      {/* Stats Cards */}
      <div className={styles["stats"]}>
        {statsData.map((item, index) => (
          <div key={index} className={`stat-card ${item.color}`}>
            <i className={`fa-solid ${item.icon} icon`}></i>
            <h2>{item.value}</h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      {/* Categories Title */}
      <div className={styles["section-title"]}>
        <h2>استكشف المجالات التعليمية</h2>
        <p>اختر من بين مجموعة واسعة من المجالات التعليمية المصممة لتلبية احتياجاتك</p>
      </div>

      {/* Categories */}
      <div className={styles["categories"]}>
        {categoriesData.map((cat, index) => (
          <div key={index} className={`category-card ${cat.color}`}>
            <i className={`fa-solid ${cat.icon} cat-icon`}></i>
            <h3>{cat.title}</h3>
            <span>{cat.courses}</span>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Stats;