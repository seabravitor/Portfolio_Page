import React from "react";
import { NavLink, withRouter } from "react-router-dom";

function Navigation() {
  return (
    <div className="topbar">
      <h2>Vitor Seabra Sansão</h2>
      <nav>
        <ul>
          <li><NavLink exact className="nav-link" activeClassName="active" to="/">Me</NavLink></li>
          <li><NavLink exact className="nav-link" activeClassName="active" to="/resume">Curriculum</NavLink></li>
          <li><NavLink exact className="nav-link" activeClassName="active" to="/projects">Projects</NavLink></li>
        </ul>
      </nav>
    </div>
  );
}

export default withRouter(Navigation);
