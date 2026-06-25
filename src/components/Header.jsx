import { NavLink } from "react-router-dom";
const Header = () => (
  <nav className="nav-links">
    <NavLink to="/">Home</NavLink>
    <NavLink to="/about">About</NavLink>
    <NavLink to="/contact">Contact</NavLink>
    <NavLink to="/posts">Posts</NavLink>
  </nav>
);
export default Header;
