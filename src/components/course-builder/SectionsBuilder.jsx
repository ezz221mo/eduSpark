import styles from "../../assets/css/course-builder.module.css"

export default function SectionsBuilder({ addSection }) {
  return (
    <>
      {/* ══ SECTIONS LIST ══ */}
      <div className={styles["builder-left"]}>
        <div id="sectionsList"></div>

        {/* Add Section */}
        <div 
          className={styles["add-section-card"]} 
          id="addSectionBtn" 
          onClick={addSection}
        >
          <i 
            className="fas fa-plus-circle" 
            style={{ fontSize: "20px", color: "var(--green)" }}
          ></i>
          <span>إضافة قسم جديد</span>
        </div>
      </div>
    </>
  );
}