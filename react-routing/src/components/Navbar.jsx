import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="Nav">
      <Link to="/" className="link">Home</Link> |
      <Link to="/about" className="link">About</Link> |
      <Link to="/product" className="link">Product</Link> |
      <Link to="/contact" className="link">Contact us</Link> | 
      <Link to="/login" className="link">Login</Link>

    </nav>
  )
}

export default Navbar