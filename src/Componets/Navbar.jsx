import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#333" }}>
      <Link to="/" style={{ color: "#fff", margin: "10px" }}>Home</Link>
      <Link to="/about" style={{ color: "#fff", margin: "10px" }}>About</Link>
      <Link to="/login" style={{ color: "#fff", margin: "10px" }}>Login</Link>
      <Link to="/register" style={{ color: "#fff", margin: "10px" }}>Register</Link>
      <Link to="/contact" style={{ color: "#fff", margin: "10px" }}>Contact</Link>
      <Link to="/preview" style={{ color: "#fff", margin: "10px" }}>Preview</Link>
    </nav>
  );
};

export default Navbar;
