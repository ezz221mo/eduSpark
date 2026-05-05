import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import styles from "../../assets/css/ParentDashboard.module.css"

const LearningChart = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const chart = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: [
          "الإثنين","الثلاثاء","الأربعاء",
          "الخميس","الجمعة","السبت","الأحد"
        ],
        datasets: [
          {
            data: [45, 80, 60, 95, 70, 40, 55],
            backgroundColor: "#89b084",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
      },
    });

    return () => chart.destroy();
  }, []);

  return (
    <div className={styles["chart-card"]}>
      <div className={styles["card-title"]}>نشاط التعلم</div>
      <canvas ref={canvasRef} id="learningChart"></canvas>
    </div>
  );
};

export default LearningChart;