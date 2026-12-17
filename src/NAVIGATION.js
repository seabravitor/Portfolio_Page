
import React from "react";
import { NavLink, Link, withRouter } from "react-router-dom";

function Navigation() {
  return (
    <div className="topbar">
      <h2>Vitor Seabra Sansão</h2>

      <nav>
        <ul className="main-nav">
          <li>
            <NavLink exact className="nav-link" activeClassName="active" to="/">
              Me
            </NavLink>
          </li>

          <li className="nav-dropdown">
            <NavLink
              exact
              className="nav-link"
              activeClassName="active"
              to="/resume"
            >
              Curriculum
            </NavLink>

            <ul className="dropdown-menu">
              <li><Link to="/resume#work">Work</Link></li>
              <li><Link to="/resume#academic">Academic</Link></li>
              <li><Link to="/resume#expertise">Expertise</Link></li>
            </ul>
          </li>

          <li>
            <NavLink exact className="nav-link" activeClassName="active" to="/projects">
              Projects
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default withRouter(Navigation);
