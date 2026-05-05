import styles from "../../assets/css/style.module.css"

const features = [
  { icon: "fa-clock", title: "دروس قصيرة", text: "مدة الدروس من 2 إلى 5 دقائق فقط. لا مقاطع طويلة.",color:"blue" },
  { icon: "fa-play", title: "تعلّم بالتطبيق", text: "مهام بسيطة بعد كل درس تساعدك على التذكر بشكل أفضل.",color:"green" },
  { icon: "fa-heart", title: "بلا ضغوط", text: "لا درجات. لا امتحانات. خذ الوقت الذي تحتاجه." ,color:"orange"},
  { icon: "fa-brain", title: "ذكاء اصطناعي", text: "مناهج تتكيف مع وتيرة تعلّم طفلك تلقائياً.",color:"green" },
  { icon: "fa-users", title: "معلمون", text: "مدرّسون من أفضل المؤسسات التعليمية في العالم.",color:"blue" },
  { icon: "fa-trophy", title: "تقدّم ممتع", text: "حافظ على دافعية أطفالك بالشارات والمكافآت والمسارات.",color:"orange" },
];

const Features = () => {
  return (
    <section className={styles["why-section"]}>
      <h2>لماذا تختارنا؟ WeCan؟</h2>
        <p className={styles["subtitle"]}>نؤمن بأن الجميع يستطيع التعلم. نحن فقط نغيّر طريقة التعليم.</p>
      <div className={styles["features-grid"]}>
        {features.map((f, i) => (
          <div key={i} className={styles["feature-card"]}>
            <div className={`icon-box ${f.color}`}><i className={`fas ${f.icon}`}></i></div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;