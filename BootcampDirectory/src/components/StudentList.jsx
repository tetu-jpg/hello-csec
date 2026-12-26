
import StudentCard from "./StudentCard";
import React from "react";
function StudentList({ students }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found matching your search.</p>
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentList;
