import { Outlet } from "react-router-dom";
import TeacherSidebar from "./TeacherSidebar";
import { useMobileMenu } from "../../hooks/useMobileMenu";

export default function TeacherLayout() {
  const { isOpen, open, close, toggle } = useMobileMenu();

  return (
    <>
      <TeacherSidebar isOpen={isOpen} onClose={close} />
      <Outlet context={{ open, close, toggle }} />
    </>
  );
}
