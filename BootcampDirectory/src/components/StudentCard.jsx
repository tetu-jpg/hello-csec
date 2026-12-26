import React from "react";
function StudentCard({ student }) {
  return (
    <div className="student-card">
      <div className="avater-circle">
        <img src={student.avatar} alt={student.name}/>
      </div>
      <h3 className="student-name">{student.name}</h3>
      <p className="student-course">{student.course}</p>
      <div className="card">
        <p className="student-meta">Id:{student.id}</p>
        <p className="student-meta">{student.email}</p>
      </div>
    </div>
  )
}

export default StudentCard