import React, { useEffect, useState } from "react";
import Navbar from "../components/Courses/Navbar";
import CourseFilters from "../components/Courses/CourseFilters";
import CourseCard from "../components/Courses/CourseCard";
import Footer from "../components/layout/Footer";
import styles from "../assets/css/style.module.css";

import { getCourses } from "../services/coursesApi";
import { useNavigate } from "react-router-dom";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const handleSelectCourse = (course) => {
    sessionStorage.setItem("selectedCourse", JSON.stringify(course));
    navigate(`/course-detail?id=${course.id}`);
  };

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const data = await getCourses(
        { page: 1, page_size: 50, is_published: true },
        token
      );

      setCourses(data);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "all" || c.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <>
      <Navbar />

      <div className={styles.container}>
        <div className={styles["page-header"]}>
          <h1>استكشف الكورسات</h1>
          <p>اكتشف عالماً من المعرفة مصمماً لكل عمر ومستوى.</p>
        </div>

        <CourseFilters
          onSearch={setSearch}
          onFilter={setCategory}
          activeCategory={category}
        />

        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <div className={styles["courses-grid"]}>
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onSelect={handleSelectCourse}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}