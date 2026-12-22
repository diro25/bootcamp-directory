import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import studentsData from "./data/students";

function App() {
  const [students] = useState(studentsData);
  const [searchTerm, setSearchTerm] = useState("");

  const query = searchTerm.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
  );

  return (
    <>
      <Header
        title="Bootcamp Directory"
        subtitle="Meet the students of the CSEC ASTU Community Bootcamp"
      />
      <main>
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <p className="result-count" aria-live="polite">
          {filteredStudents.length} of {students.length} students shown
        </p>
        <StudentList students={filteredStudents} />
      </main>
    </>
  );
}

export default App;