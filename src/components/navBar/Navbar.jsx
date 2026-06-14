import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="container">
        <div className="logo">
          <img src="/logo.png" alt="University Logo" />
        </div>
        <div className="items">
          <ul>
            <li>
              <NavLink to="/home" className={({ isActive }) => (isActive ? "active" : undefined)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/students" className={({ isActive }) => (isActive ? "active" : undefined)}>
                Students
              </NavLink>
            </li>
            <li>
              <NavLink to="/teachers" className={({ isActive }) => (isActive ? "active" : undefined)}>
                Teachers
              </NavLink>
            </li>
            <li>
              <NavLink to="/courses" className={({ isActive }) => (isActive ? "active" : undefined)}>
                Courses
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : undefined)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
