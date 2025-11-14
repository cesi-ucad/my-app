import React, { useState, useEffect } from "react";
import StudentCard from "./StudentCard";
import studentsData from "../data/students.json";
import { Student } from "../types";

function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);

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