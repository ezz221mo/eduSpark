import React from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function SettingsPanel({ settings, setSettings }) {
  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>⚙️</div>
        <div>
          <h3>إعدادات النشر</h3>
          <p>التحكم في الظهور والوصول</p>
        </div>
      </div>

      <div className={styles["card-body"]}>

        <div className={styles["toggle-row"]}>
          <div>
            <div className={styles["toggle-label"]}>كورس عام</div>
            <div className={styles["toggle-sub"]}>يظهر لجميع الطلاب</div>
          </div>

          <label className={styles["toggle"]}>
            <input
              type="checkbox"
              checked={settings.isPublic}
              onChange={() => toggle("isPublic")}
            />
            <span className={styles["toggle-slider"]}></span>
          </label>
        </div>

        <div className={styles["toggle-row"]}>
          <div>
            <div className={styles["toggle-label"]}>السماح بالتعليقات</div>
            <div className={styles["toggle-sub"]}>يمكن للطلاب التفاعل</div>
          </div>

          <label className={styles["toggle"]}>
            <input
              type="checkbox"
              checked={settings.allowComments}
              onChange={() => toggle("allowComments")}
            />
            <span className={styles["toggle-slider"]}></span>
          </label>
        </div>

        <div className={styles["toggle-row"]}>
          <div>
            <div className={styles["toggle-label"]}>إلزامي</div>
            <div className={styles["toggle-sub"]}>إجبار الطلاب على إتمامه</div>
          </div>

          <label className={styles["toggle"]}>
            <input
              type="checkbox"
              checked={settings.mandatory}
              onChange={() => toggle("mandatory")}
            />
            <span className={styles["toggle-slider"]}></span>
          </label>
        </div>

        <div className={styles["toggle-row"]}>
          <div>
            <div className={styles["toggle-label"]}>شهادة إتمام</div>
            <div className={styles["toggle-sub"]}>إصدار شهادة عند الإكمال</div>
          </div>

          <label className={styles["toggle"]}>
            <input
              type="checkbox"
              checked={settings.certificate}
              onChange={() => toggle("certificate")}
            />
            <span className={styles["toggle-slider"]}></span>
          </label>
        </div>

        <div className={styles["toggle-row"]}>
          <div>
            <div className={styles["toggle-label"]}>إشعار الطلاب</div>
            <div className={styles["toggle-sub"]}>إرسال إشعار عند النشر</div>
          </div>

          <label className={styles["toggle"]}>
            <input
              type="checkbox"
              checked={settings.notify}
              onChange={() => toggle("notify")}
            />
            <span className={styles["toggle-slider"]}></span>
          </label>
        </div>

      </div>
    </div>
  );
}