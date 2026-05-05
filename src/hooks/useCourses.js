import { useState } from "react";
import { coursesData } from "../data/courses";

export default function useCourses() {
  const [courses, setCourses] = useState(coursesData);
  const [filter, setFilter] = useState("pending");
  const [toast, setToast] = useState(null);
  const [rejectId, setRejectId] = useState(null);

  const approveCourse = (id) => {
    setCourses(prev =>
      prev.map(c =>
        c.id === id ? { ...c, status: "approved" } : c
      )
    );
    showToast("تم قبول الكورس", "success");
  };

  const rejectCourse = (id) => {
    setCourses(prev =>
      prev.map(c =>
        c.id === id ? { ...c, status: "rejected" } : c
      )
    );
    showToast("تم رفض الكورس", "error");
  };

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filtered =
    filter === "all"
      ? courses
      : courses.filter(c => c.status === filter);

  return {
    courses: filtered,
    setFilter,
    filter,
    approveCourse,
    rejectCourse,
    toast,
    rejectId,
    setRejectId,
  };
}