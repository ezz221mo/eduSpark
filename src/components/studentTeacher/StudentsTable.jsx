import { useState, useMemo } from "react";
import styles from "../../assets/css/studentTeacher.module.css"

export default function StudentsTable({ students, onSelect }) {
  const [sortKey, setSortKey] = useState("name");
  const [sortDir, setSortDir] = useState(1);

  const sortedStudents = useMemo(() => {
    return [...students].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];

      if (typeof av === "number") {
        return (av - bv) * sortDir;
      }

      return av.toString().localeCompare(bv.toString()) * sortDir;
    });
  }, [students, sortKey, sortDir]);

  function handleSort(key) {
    if (key === sortKey) {
      setSortDir((prev) => -prev);
    } else {
      setSortKey(key);
      setSortDir(1);
    }
  }

  return (
    <div id="tableView">
      <div className={styles["table-wrap"]}>
        <div className={styles["table-scroll"]}>

          <table>

            {/* HEADER */}
            <thead>
              <tr>

                <th onClick={() => handleSort("name")}>
                  الطالب <span>↕</span>
                </th>

                <th onClick={() => handleSort("class")}>
                  الصف <span>↕</span>
                </th>

                <th onClick={() => handleSort("gradeNum")}>
                  الدرجة <span>↕</span>
                </th>

                <th>التقدم</th>

                <th onClick={() => handleSort("attendance")}>
                  الحضور <span>↕</span>
                </th>

                <th onClick={() => handleSort("risk")}>
                  الخطر <span>↕</span>
                </th>

                <th>الإجراءات</th>

              </tr>
            </thead>

            {/* BODY */}
            <tbody>

              {sortedStudents.map((s) => (
                <tr key={s.id} onClick={() => onSelect?.(s)}>

                  <td>{s.name}</td>
                  <td>{s.class}</td>
                  <td>{s.gradeNum}%</td>

                  <td>
                    <div className={styles["progress-bar"]}>
                      <div
                        className={styles["progress-fill"]}
                        style={{ width: `${s.progress}%` }}
                      />
                    </div>
                  </td>

                  <td>{s.attendance}%</td>

                  <td>{s.risk}</td>

                  <td>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect?.(s);
                      }}
                    >
                      عرض
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}