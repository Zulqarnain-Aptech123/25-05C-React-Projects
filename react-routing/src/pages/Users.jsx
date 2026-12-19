import { useParams } from "react-router-dom"

const Users = () => {
  const {id,name} = useParams();
  return (
    <div>
      <h1>User Profile</h1>
      <p>User ID: {id} </p>
      <p>USer Name: {name}</p>
    </div>
  )
}

export default Users