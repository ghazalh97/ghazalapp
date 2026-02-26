import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="link">Home</NavLink>
      <NavLink to="/products" className="link">Products</NavLink>
    </nav>
  );
}