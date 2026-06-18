import { useMemo, useState } from "react";

import AddUserModal from "../components/UsersAdmin/AddUserModal";
import FiltersBar from "../components/UsersAdmin/FiltersBar";
import StatsMini from "../components/UsersAdmin/StatsMini";
import Topbar from "../components/UsersAdmin/Topbar";
import UsersTable from "../components/UsersAdmin/UsersTable";

import styles from "../assets/css/users.module.css";
import { usersData } from "../data/usersData";
import { useOutletContext } from "react-router-dom";

export default function UsersAdmin() {
  const [users, setUsers] = useState(usersData);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const { toggle: toggleSidebar } = useOutletContext();

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchSearch = !search || u.name.includes(search) || u.email.includes(search);
      const matchRole = !role || u.role === role;
      const matchStatus = !status || u.status === status;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, role, status]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <>
      <div className={styles["main"]}>
        <Topbar
          toggleSidebar={toggleSidebar}
          toggleTheme={toggleTheme}
          onOpenModal={() => setModalOpen(true)}
        />

        <div className={styles["content"]}>
          <StatsMini />

          <FiltersBar
            onSearch={setSearch}
            onRoleFilter={setRole}
            onStatusFilter={setStatus}
          />

          <UsersTable users={filteredUsers} setUsers={setUsers} />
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
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddUser={(newUser) => setUsers((prev) => [newUser, ...prev])}
      />
    </>
  );
}
