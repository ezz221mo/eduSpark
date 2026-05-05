import { useState } from "react";
import styles from "../../assets/css/RoleManager.module.css"

const SearchUser = ({ onSearch, loading }) => {
  const [email, setEmail] = useState("");

  return (<>
    <div className={styles["input-group"]}>
      <span className={styles["search-icon"]}>🔍</span>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="البحث بالبريد الإلكتروني"
        dir="ltr"
        id="email"
      />
</div>
      <button
        onClick={() => onSearch(email)}
        disabled={loading}
        className={`${styles["btn"]} ${styles["btn-primary"]}`}
      >
       <span className={styles["btn-text"]}>بحث عن مستخدم</span>
      </button>
    </>
  );
};

export default SearchUser;