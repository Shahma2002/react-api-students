function StudentCard({ student }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>

      <p>
        <strong>Email:</strong> {student.email}
      </p>

      <p>
        <strong>Phone:</strong> {student.phone}
      </p>

      <p>
        <strong>Company:</strong> {student.company.name}
      </p>
    </div>
  );
}

export default StudentCard;