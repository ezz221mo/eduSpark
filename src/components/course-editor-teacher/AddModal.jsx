import { useState } from "react";
import styles from "../../assets/css/course-editor-teacher.module.css";

export default function AddModal({ isOpen, onClose, onSubmit }) {
  const [type, setType] = useState("lecture"); // lecture | quiz | assignment

  const handleTypeSwitch = (t) => setType(t);

  return (
    isOpen && (
      <div className={styles["modal-overlay"]}>
        <div className={styles["modal"]}>
          <div className={styles["modal-header"]}>
            <span className={styles["modal-title"]}>
              {type === "lecture" && "إضافة محاضرة"}
              {type === "quiz" && "إضافة اختبار"}
              {type === "assignment" && "إضافة واجب"}
            </span>
            <button className={styles["modal-close"]} onClick={onClose}>✕</button>
          </div>
          <div className={styles["modal-body"]}>
            <div className={styles["type-tabs"]}>
              <button
                className={`type-tab ${type === "lecture" ? "act-lec" : ""}`}
                onClick={() => handleTypeSwitch("lecture")}
              >
                📖 <span className={styles["tab-label"]}>محاضرة</span>
              </button>
              <button
                className={`type-tab ${type === "quiz" ? "act-lec" : ""}`}
                onClick={() => handleTypeSwitch("quiz")}
              >
                🧠 <span className={styles["tab-label"]}>اختبار</span>
              </button>
              <button
                className={`type-tab ${type === "assignment" ? "act-lec" : ""}`}
                onClick={() => handleTypeSwitch("assignment")}
              >
                📝 <span className={styles["tab-label"]}>واجب</span>
              </button>
            </div>

            {/* Lecture Fields */}
            {type === "lecture" && (
              <div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>عنوان المحاضرة</label>
                  <input className={styles["mi"]} placeholder="مثال: مقدمة في المجموعة الشمسية" />
                </div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>المدة (بالدقائق)</label>
                  <input className={styles["mi"]} type="number" defaultValue={45} min={5} />
                </div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>رابط الفيديو (اختياري)</label>
                  <input className={styles["mi"]} placeholder="https://youtube.com/..." />
                </div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>الملاحظات / الوصف</label>
                  <textarea className="mt" placeholder="ماذا سيتعلم الطلاب؟"></textarea>
                </div>
              </div>
            )}

            {/* Quiz Fields */}
            {type === "quiz" && (
              <div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>عنوان الاختبار</label>
                  <input className={styles["mi"]} placeholder="مثال: اختبار سريع في الكواكب" />
                </div>
                <div className={styles["m2col"]}>
                  <div className={styles["mf"]}>
                    <label className={styles["ml"]}>الوقت المحدد (دقيقة)</label>
                    <input className={styles["mi"]} type="number" defaultValue={20} min={1} />
                  </div>
                  <div className={styles["mf"]}>
                    <label className={styles["ml"]}>درجة النجاح (%)</label>
                    <input className={styles["mi"]} type="number" defaultValue={70} min={1} max={100} />
                  </div>
                </div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>تاريخ التسليم</label>
                  <input className={styles["mi"]} type="date" />
                </div>
              </div>
            )}

            {/* Assignment Fields */}
            {type === "assignment" && (
              <div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>عنوان الواجب</label>
                  <input className={styles["mi"]} placeholder="مثال: مقال عن المجموعة الشمسية" />
                </div>
                <div className="m2col">
                  <div className={styles["mf"]}>
                    <label className={styles["ml"]}>تاريخ التسليم</label>
                    <input className={styles["mi"]} type="date" />
                  </div>
                  <div className={styles["mf"]}>
                    <label className={styles["ml"]}>الدرجة الكاملة</label>
                    <input className={styles["mi"]} type="number" defaultValue={100} min={1} />
                  </div>
                </div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>النوع</label>
                  <select className={styles["ms"]}>
                    <option>مقال كتابي</option>
                    <option>مشروع / عرض تقديمي</option>
                    <option>تقرير بحثي</option>
                    <option>تقرير معملي</option>
                    <option>عمل إبداعي</option>
                    <option>أخرى</option>
                  </select>
                </div>
                <div className={styles["mf"]}>
                  <label className={styles["ml"]}>التعليمات</label>
                  <textarea className={styles["mt"]} placeholder="اشرح متطلبات الواجب..."></textarea>
                </div>
              </div>
            )}
          </div>

          <div className={styles["modal-footer"]}>
            <button className={styles["btn-cancel"]} onClick={onClose}>إلغاء</button>
            <button className="btn-submit green" onClick={onSubmit}>
              {type === "lecture" ? "إضافة محاضرة" : type === "quiz" ? "إضافة اختبار" : "إضافة واجب"}
            </button>
          </div>
        </div>
      </div>
    )
  );
}