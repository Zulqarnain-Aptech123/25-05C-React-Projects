import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const Dashboard = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("Islogin")
    navigate("/Login")
  }
  return (
    <div>
      <h2>Admin Dashboard Page</h2>
      <button onClick={logout}>Logout</button>
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default Dashboard
