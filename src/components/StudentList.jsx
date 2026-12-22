import StudentCard from "./StudentCard";

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty-message">No students found.</p>;
  }

  return (
    <ul className="student-list">
      {students.map((student) => (
        <li key={student.id}>
          <StudentCard
            name={student.name}
            email={student.email}
            course={student.course}
            studentId={student.studentId}
          />
        </li>
      ))}
    </ul>
  );
}

export default StudentList;