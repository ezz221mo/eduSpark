import { useState } from 'react';
import styles from"../../assets/css/course-editor-teacher.module.css";

export default function EditModal({ isOpen, onClose, itemType, itemData, onSave }) {
  const [form, setForm] = useState({ ...itemData });

  if (!isOpen) return null;

  const handleChange = e => {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  const renderFields = () => {
    switch(itemType){
      case 'lecture':
        return <>
          <label>العنوان</label>
          <input id="title" value={form.title} onChange={handleChange}/>
          <label>المدة (دقيقة)</label>
          <input id="dur" type="number" value={form.dur} onChange={handleChange}/>
          <label>رابط الفيديو</label>
          <input id="video" value={form.video} onChange={handleChange}/>
          <label>الملاحظات</label>
          <textarea id="notes" value={form.notes} onChange={handleChange}/>
          <label>الحالة</label>
          <select id="status" value={form.status} onChange={handleChange}>
            <option value="todo">لم تبدأ</option>
            <option value="next">التالية</option>
            <option value="done">منتهية</option>
          </select>
        </>;
      case 'quiz':
        return <>
          <label>العنوان</label>
          <input id="title" value={form.title} onChange={handleChange}/>
          <label>الوقت (دقيقة)</label>
          <input id="time" type="number" value={form.time} onChange={handleChange}/>
          <label>النجاح (%)</label>
          <input id="pass" type="number" value={form.pass} onChange={handleChange}/>
          <label>تاريخ التسليم</label>
          <input id="due" type="date" value={form.due} onChange={handleChange}/>
          <label>الحالة</label>
          <select id="status" value={form.status} onChange={handleChange}>
            <option value="todo">قادم</option>
            <option value="next">نشط</option>
            <option value="done">مغلق</option>
          </select>
        </>;
      case 'assignment':
        return <>
          <label>العنوان</label>
          <input id="title" value={form.title} onChange={handleChange}/>
          <label>تاريخ التسليم</label>
          <input id="due" type="date" value={form.due} onChange={handleChange}/>
          <label>الدرجة الكاملة</label>
          <input id="points" type="number" value={form.points} onChange={handleChange}/>
          <label>النوع</label>
          <select id="type" value={form.type} onChange={handleChange}>
            <option>مقال كتابي</option>
            <option>مشروع / عرض تقديمي</option>
            <option>تقرير بحثي</option>
            <option>تقرير معملي</option>
            <option>عمل إبداعي</option>
          </select>
          <label>التعليمات</label>
          <textarea id="instructions" value={form.instructions} onChange={handleChange}/>
        </>;
      default: return null;
    }
  };

  return (
    <div className={styles["modal-overlay"]}>
      <div className={styles["modal"]}>
        <div className={styles["modal-header"]}>
          <span className={styles["modal-title"]}>تعديل {itemType}</span>
          <button className={styles["modal-close"]} onClick={onClose}>✕</button>
        </div>
        <div className={styles["modal-body"]}>{renderFields()}</div>
        <div className={styles["modal-footer"]}>
          <button className={styles["btn-cancel"]} onClick={onClose}>إلغاء</button>
          <button className="btn-submit green" onClick={handleSubmit}>حفظ</button>
        </div>
      </div>
    </div>
  );
}