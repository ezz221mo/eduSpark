import styles from "../../assets/css/users.module.css";

const AddUserModal = ({ isOpen, onClose, onAddUser }) => {
  if (!isOpen) return null;

  return (
    <div
  className={`${styles["modal-overlay"]} ${
    isOpen ? styles["open"] : ""
  }`}
>
      <div className={styles["modal"]}>
        <div className={styles["modal-header"]}>
          <span className={styles["modal-title"]}>
            ➕ إضافة مستخدم جديد
          </span>

          <button className={styles["modal-close"]} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles["form-group"]}>
          <label>الاسم الأول</label>
          <input className={styles["form-input"]} />
        </div>

        <div className={styles["form-group"]}>
          <label>الاسم الأخير</label>
          <input className={styles["form-input"]} />
        </div>

        <div className={styles["form-group"]}>
          <label>البريد الإلكتروني</label>
          <input className={styles["form-input"]} />
        </div>

        <div className={styles["modal-footer"]}>
          <button onClick={onClose}>إلغاء</button>

          <button onClick={onAddUser}>
            إضافة المستخدم
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddUserModal;