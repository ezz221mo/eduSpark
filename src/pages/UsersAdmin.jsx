import { useEffect, useState } from "react";

import AddUserModal from "../components/UsersAdmin/AddUserModal";
import FiltersBar from "../components/UsersAdmin/FiltersBar";
import Sidebar from "../components/UsersAdmin/Sidebar";
import StatsMini from "../components/UsersAdmin/StatsMini";
import Topbar from "../components/UsersAdmin/Topbar";
import UsersTable from "../components/UsersAdmin/UsersTable";

import styles from "../assets/css/users.module.css";
import { getUsers } from "../services/userService";

export default function UsersAdmin() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  // ✅ دالة واحدة فقط
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const data = await getUsers({
        page: 1,
        page_size: 20,
        role: role || undefined,
        email_contains: search || undefined,
        is_active: status === "" ? undefined : status === "active",
        sort_by: "created_at",
        sort_order: "desc",
      });

      setUsers(data.items || data);
    } catch (err) {
      console.log(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  // ✅ استدعاء البيانات
  useEffect(() => {
    console.log("MODAL STATE:", open);
    fetchUsers();
  }, [role, search, status, open]);

  return (
    <>
      <div className={styles["sidebar-overlay"]} />

      <Sidebar />

      <div className={styles["main"]}>
        <Topbar
          toggleSidebar={toggleSidebar}
          toggleTheme={toggleTheme}
          onOpenModal={() => setOpen(true)}
        />

        <div className={styles["content"]}>
          <StatsMini />

          <FiltersBar
            onSearch={setSearch}
            onRoleFilter={setRole}
            onStatusFilter={setStatus}
          />

          {loading ? (
            <p style={{ padding: 20 }}>جارٍ تحميل المستخدمين...</p>
          ) : (
            <UsersTable users={users} setUsers={setUsers} />
          )}
        </div>

        <footer
          style={{
            background: "var(--surface)",
            borderTop: "1px solid var(--border)",
            padding: "18px 30px",
            textAlign: "center",
            fontSize: "13px",
            color: "var(--muted)",
          }}
        >
          © 2026 ZED. جميع الحقوق محفوظة.
        </footer>
      </div>

      <AddUserModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onAddUser={() => {
          // مؤقتاً
          console.log("add user");
        }}
      />
    </>
  );
}
