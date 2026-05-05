import { useEffect } from "react";
import styles from "../../assets/css/courses-teacher.module.css"

export default function Toast({ msg, type }) {

  useEffect(() => {
    const t = setTimeout(() => {}, 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`toast ${type}`}>
      {msg}
    </div>
  );
}