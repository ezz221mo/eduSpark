import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import { useMobileMenu } from "../../hooks/useMobileMenu";

export default function AdminLayout() {
  const { isOpen, open, close, toggle } = useMobileMenu();

  return (
    <>
      <AdminSidebar isOpen={isOpen} onClose={close} />
      <Outlet context={{ open, close, toggle }} />
    </>
  );
}
