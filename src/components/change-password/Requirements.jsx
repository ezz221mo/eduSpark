import styles from "../../assets/css/change-password.module.css"
const Requirements = ({ checks }) => {
  const requirementsList = [
    { key: "length", label: "8 أحرف على الأقل" },
    { key: "upper", label: "حرف كبير" },
    { key: "lower", label: "حرف صغير" },
    { key: "number", label: "رقم" },
    { key: "special", label: "رمز خاص" },
  ];

  return (
    <div className={styles["requirements"]}>
      {requirementsList.map((req) => (
        <div
          key={req.key}
          className={`${styles["req-item"]} ${checks[req.key] ? "met" : ""}`}
        >
          <i className="fas fa-check"></i>
          {req.label}
        </div>
      ))}
    </div>
  );
};

export default Requirements;