import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/home">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/compare">Compare</Link>
      <Link to="/compareVisual">Visual Comparison</Link>
      <Link to="/signup">Signup</Link> {/* ✅ Added Signup */}
      <Link to="/login">Login</Link> {/* ✅ Added Login */}
    
    </nav>
  );
};

export default Navbar;
