import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Product from "./pages/Product"
import Contact from "./pages/Contact"

const App = () => {
  return (
    <>
    <div>
      <h1>React Router</h1>  
    </div>
    <div className="NavBar">

      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/product" element={<Product/>} />
        <Route path="/contact" element={<Contact/>} />

      </Routes>

    </div>
    </>
  )
}

export default App
