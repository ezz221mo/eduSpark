import Topbar from "./Topbar";
import styles from "../../assets/css/CourseApprovalsPage.module.css";
import { useOutletContext } from "react-router-dom";

export default function Layout({ children }) {
  const { open } = useOutletContext();

  return (
    <div className={styles["main"]}>
      <Topbar onMenuClick={open} />
      {children}
    </div>
  );
}
