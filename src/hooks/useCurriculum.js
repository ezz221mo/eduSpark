import { useEffect } from "react";

export default function useCurriculum() {

  useEffect(() => {
    console.log("Curriculum Loaded");

    // هون بتحط السكربت كامل بدون تغيير 🔥
    // (addSection, addLesson, renderSection, etc)

  }, []);

  const toggleSidebar = () => {
    document.getElementById("sidebar")?.classList.toggle("open");
  };

  const toggleTheme = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "" : "dark");
  };

  const publishCurriculum = () => {
    alert("تم النشر 🚀");
  };

  const addSection = () => {
    alert("إضافة قسم");
  };

  const saveLesson = () => {
    alert("تم الحفظ");
  };

  const closeModal = () => {
    document.getElementById("editModal")?.classList.remove("open");
  };

  return {
    toggleSidebar,
    toggleTheme,
    publishCurriculum,
    addSection,
    saveLesson,
    closeModal
  };
}