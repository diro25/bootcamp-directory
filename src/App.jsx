import { useState } from "react";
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
    <main>
      <h1>Bootcamp Directory</h1>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <p>
        {filteredStudents.length} of {students.length} students shown
      </p>
      <StudentList students={filteredStudents} />
    </main>
  );
}

export default App;