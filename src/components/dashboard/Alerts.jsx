import styles from"../../assets/css/admin.module.css";

const Alerts = () => {
  const alerts = [
    {
      type: "error",
      icon: "🚨",
      title: "محاولات دخول مشبوهة",
      desc: "رُصدت 5 محاولات تسجيل دخول فاشلة من عنوان IP غير معروف - يُنصح بمراجعة السجلات",
      time: "منذ 5 س"
    },
    {
      type: "warn",
      icon: "⚠️",
      title: "التخزين يقترب من الحد الأقصى",
      desc: "استُخدم 67% من مساحة التخزين. يُنصح بتوسعة الطاقة الاستيعابية قريباً",
      time: "منذ 2 س"
    },
    {
      type: "info",
      icon: "ℹ️",
      title: "طلبات موافقة معلمين جديدة (3)",
      desc: "يوجد 3 طلبات انضمام لمعلمين جدد تنتظر المراجعة والموافقة",
      time: "منذ 4 س"
    },
    {
      type: "success",
      icon: "✅",
      title: "تحديث النظام تمّ بنجاح",
      desc: "تم تطبيق تحديث النظام الإصدار v2.4.1 بنجاح دون أي انقطاع في الخدمة",
      time: "أمس"
    },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>التنبيهات والإشعارات</span>
        <a href="#" className={styles["card-link"]}>تعليم الكل كمقروء</a>
      </div>
      <div className={styles["alerts-list"]}>
        {alerts.map((alert, idx) => (
          <div key={idx} className={`${styles["alert-item"]} ${alert.type}`}>
            <span className={styles["alert-icon"]}>{alert.icon}</span>
            <div>
              <div className={styles["alert-title"]}>{alert.title}</div>
              <div className={styles["alert-desc"]}>{alert.desc}</div>
            </div>
            <span className={styles["alert-time"]}>{alert.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alerts;