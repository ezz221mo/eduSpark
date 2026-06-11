import styles from "../../assets/css/sign.module.css"

export default function FeaturesPanel() {
  const features = [
    "مسارات تعليمية مخصصة",
    "مساعد ذكي متاح على مدار الساعة",
    "معلمون متخصصون",
    "شهادات معتمدة"
  ];

  return (
    <div className={styles["auth-illustration"]}>
      <div className={styles["illustration-content"]}>

        <h3>✨ تعلّم ذكي ينتظرك</h3>

        <ul className={styles["features-list"]}>
          {features.map((f, i) => (
            <li key={i}>
              <i className="fas fa-check-circle"></i>
              {f}
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}