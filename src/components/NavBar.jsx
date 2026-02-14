import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <ul className="nav">
      <li className="nav-item">
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink className="nav-link" to="/projects">
          Projects
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink className="nav-link" to="/education">
          Education
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink className="nav-link" to="/about">
          About
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink className="nav-link" to="/resume">
          Resume
        </NavLink>
      </li>
    </ul>
  );
}

export default NavBar;
