import { useState } from "react"
import StudentForm from "./Components/StudentForm"
import StudentList from "./Components/StudentList"

const App = () => {
  const [student, setStudent] = useState([]);
  const addStudent = ({name, email}) => {
    setStudent([...student, {name, email}])
  }
  return (
    <div>
      <h2>Student Management</h2>
      <StudentForm addStudent= {addStudent} />

      <StudentList students= {student} />
      
    </div>
  )
}

export default App
