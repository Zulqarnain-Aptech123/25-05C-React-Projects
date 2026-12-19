import Navbar from "./components/Navbar"
import UserContext from "./context/UserContext"

const App = () => {
  const user = {
    name : "Ali",
    email : "ali@gmail.com",
    role : "Student"
  }
  return (
    <UserContext.Provider value= {}>
      <div>
        <h1>ContextAPI </h1>
        <Navbar />
      </div>
    </UserContext.Provider>
  )
}

export default App
