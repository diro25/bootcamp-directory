import StudentCard from "./components/StudentCard";
import students from "./data/students";

function App() {
  const first = students[0];

  return (
    <main>
      <h1>Bootcamp Directory</h1>
      <StudentCard
        name={first.name}
        email={first.email}
        course={first.course}
        studentId={first.studentId}
      />
    </main>
  );
}

export default App;