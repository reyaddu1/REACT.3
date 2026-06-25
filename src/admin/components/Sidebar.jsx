import { NavLink } from "react-router-dom";
const Sidebar = () => (
  <aside className="sidebar">
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/admin">Dashboard</NavLink>
      <NavLink to="/admin/posts">Admin Posts</NavLink>
    </nav>
  </aside>
);
export default Sidebar;
