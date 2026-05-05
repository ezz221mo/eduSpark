import styles from "../../assets/css/studentTeacher.module.css"

export default function StudentModal({
  isOpen,
  onClose,
  onAddStudent,
  form,
  setForm
}) {
  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!form.firstName || !form.lastName) return;

    onAddStudent(form);

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      className: ""
    });

    onClose();
  };

  return (
    <div className={styles["modal-overlay"]} onClick={onClose}>
      <div className={styles["modal"]} onClick={(e) => e.stopPropagation()}>

        <div className={styles["modal-header"]}>
          <span className={styles["modal-title"]}>➕ إضافة طالب</span>
          <button className={styles["modal-close"]} onClick={onClose}>✕</button>
        </div>

        <div className={styles["modal-body"]}>

          <div className={styles["grid-2"]}>
            <div className={styles["modal-field"]}>
              <label className={styles["modal-label"]}>الاسم الأول</label>
              <input
                className={styles["modal-input"]}
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="محمد"
              />
            </div>

            <div className={styles["modal-field"]}>
              <label className={styles["modal-label"]}>اسم العائلة</label>
              <input
                className={styles["modal-input"]}
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="أحمد"
              />
            </div>
          </div>

          <div className={styles["modal-field"]}>
            <label className={styles["modal-label"]}>البريد الإلكتروني</label>
            <input
              className={styles["modal-input"]}
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="student@school.edu"
            />
          </div>

          <div className={styles["modal-field"]}>
            <label className={styles["modal-label"]}>الصف</label>
            <select
              className={styles["modal-select"]}
              name="className"
              value={form.className}
              onChange={handleChange}
            >
              <option value="">اختر الصف</option>
              <option value="7A">الصف السابع أ</option>
              <option value="7B">الصف السابع ب</option>
              <option value="8A">الصف الثامن أ</option>
              <option value="8B">الصف الثامن ب</option>
            </select>
          </div>

        </div>

        <div className={styles["modal-footer"]}>
          <button className={styles["btn-cancel"]} onClick={onClose}>
            إلغاء
          </button>

          <button className={styles["btn-submit"]} onClick={handleSubmit}>
            إضافة الطالب
          </button>
        </div>

      </div>
    </div>
  );
}