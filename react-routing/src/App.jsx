import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
// import Home from "./pages/Home"
const Home = lazy(() => import("./pages/Home"))
import About from "./pages/About"
// import Product from "./pages/Product"
const Product = lazy(() => import("./pages/Product"))
import Contact from "./pages/Contact"
import Users from "./pages/Users"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Profile from "./pages/Profile"
import Settings from "./pages/Settings"
import NotFound from "./pages/NotFound"
import { lazy } from "react"

const App = () => {
  return (
    <>
      <div>
        <h1>React Router</h1>
      </div>
      <div className="NavBar">

        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/user/:name" element={<Users/>} /> */}
          <Route path="/login" element={<Login />} />
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/Dashboard/profile" element={<Profile />} />
          <Route path="/dashboard/settings" element={<Settings />} />\
          <Route path="/dashboard/users" element={<Users />} />
          <Route path="*" element={<NotFound />} />



        </Routes>

      </div>
    </>
  )
}

export default App
