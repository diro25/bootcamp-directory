function StudentCard({ name, email, course, studentId }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="student-card">
      <div className="avatar" aria-hidden="true">{initials}</div>
      <h3>{name}</h3>
      <p>{email}</p>
      <p>{course}</p>
      <p>ID: {studentId}</p>
    </article>
  );
}

export default StudentCard;