import React, { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import { studentsData, categories } from "./data/student";

import "./App.css";

function App() {
  const [students] = useState(studentsData);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter((student) => {
    const matchesCategory =
      activeCategory === "All" || student.category === activeCategory;
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-container">
      <Header />

      <div className="toolbar">
        <nav className="filter-tabs" aria-label="Student categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`tab-btn ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </div>

      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;
