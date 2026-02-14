import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <ul className="nav nav-underline">
      <li className="nav-item">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Home
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Projects
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink
          to="/education"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Education
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About
        </NavLink>
      </li>

      <li className="nav-item">
        <NavLink
          to="/resume"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Resume
        </NavLink>
      </li>
    </ul>
  );
}

export default NavBar;
