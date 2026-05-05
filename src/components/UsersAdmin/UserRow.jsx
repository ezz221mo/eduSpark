import styles from "../../assets/css/users.module.css";

export default function UserRow({ user, onDelete }) {
  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.role}</td>
      <td>{user.status}</td>

      <td>
        <button className={styles["act-btn"]}>تعديل</button>
        <button onClick={onDelete} className={`${styles["act-btn"]} ${styles["danger"]}`}>حذف</button>
      </td>
    </tr>
  );
}