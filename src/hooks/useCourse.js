import { useState } from "react";

export default function useCourse() {
  const [lectures, setLectures] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const addLecture = (lecture) => {
    setLectures(prev => [...prev, { ...lecture, id: Date.now() }]);
  };

  const deleteItem = (type, id) => {
    const map = {
      lecture: setLectures,
      quiz: setQuizzes,
      assignment: setAssignments,
    };

    map[type](prev => prev.filter(item => item.id !== id));
  };

  return {
    lectures,
    quizzes,
    assignments,
    addLecture,
    deleteItem
  };
}