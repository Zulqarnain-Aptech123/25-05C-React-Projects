import { useContext } from "react"
import UserContext from "../context/UserContext"

const Profile = () => {
    const name = useContext(UserContext)
  return (
    <div>
      <h2>Profile</h2>
      <p>Welcome, {}!</p>
    </div>
  )
}

export default Profile
