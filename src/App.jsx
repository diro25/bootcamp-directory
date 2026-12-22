import StudentList from "./components/StudentList";
import students from "./data/students";

function App() {
  return (
    <main>
      <h1>Bootcamp Directory</h1>
      <StudentList students={students} />
    </main>
  );
}

export default App;