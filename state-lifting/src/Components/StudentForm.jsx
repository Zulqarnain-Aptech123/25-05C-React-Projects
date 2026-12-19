import { useState } from "react"

const StudentForm = ({addStudent}) => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
   event.preventDefault();
   if(name.trim()=="" && email.trim()=="") return ;
   addStudent({name, email})

   setName("")
   setEmail("")
    
  }
  return (
    <div>
      <form>
        <label>
          Name:
          <input type="text" value={name} onChange={ (event)=> setName(event.target.value) } />
        </label>
        <br />
        <br />
        <label>
          Email:
          <input type="email" value={email}  onChange={ (event)=> setEmail(event.target.value) }  />
        </label>
        <br />
        <br />
        <button onClick={handleSubmit} type="submit">Add Student</button>
      </form>
    </div>
  )
}

export default StudentForm
