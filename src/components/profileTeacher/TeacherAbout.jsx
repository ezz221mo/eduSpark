import styles from "../../assets/css/TeacherPage.module.css"

export default function TeacherAbout() {
  const certificates = [
    {
      title: "ماجستير علوم الحاسب",
      subtitle: "جامعة الملك عبدالله، 2018",
    },
    {
      title: "معلم جوجل معتمد - المستوى الثاني",
      subtitle: "شهادة Google، 2020",
    },
  ];

  return (
    <section className={styles["card"]}>

      <h2>عن المعلم</h2>

      <p>
        مرحباً! أنا علي، مطور متكامل سابق تحوّلت إلى التدريس. أؤمن بأن البرمجة
        هي محو الأمية الجديد وأن كل طفل يجب أن يفهم المنطق الذي يقف خلف
        التكنولوجيا التي يستخدمها يوميًا.
      </p>
<br />
      <p>
        أسلوبي في التدريس قائم على المشاريع والتفاعل. لن نحفظ الأكواد فحسب —
        بل سنبني ألعاباً ومواقع إلكترونية ونحل مشكلات حقيقية. لديّ أكثر من 10
        سنوات خبرة في مجال التقنية، عملت خلالها في شركات عالمية كبرى.
      </p>

      <div className={styles["cert-section"]}>
        <div className={styles["cert-title"]}>الشهادات والتعليم</div>

        {certificates.map((cert, index) => (
          <div className={styles["cert-item"]} key={index}>
            <div className={styles["cert-dot"]}>✓</div>

            <div>
              <div className={styles["cert-name"]}>{cert.title}</div>
              <div className={styles["cert-sub"]}>{cert.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}