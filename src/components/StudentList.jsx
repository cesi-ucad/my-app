import React, { useState, useEffect } from "react";
import StudentCard from "./StudentCard";
import studentsData from "../data/students.json";

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    setStudents(studentsData);
  }, []);

  return (
    <div className="student-list">
      {students.map((s) => (
        <StudentCard key={s.id} student={s} />
      ))}
    </div>
  );
}

export default StudentList;
