const StudentList = ({students}) => {
  return (
    <div>
      <h5>Student List</h5>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            <span>{index + 1}.</span>
            <strong>{student.name}</strong>
             - {student.email}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default StudentList
