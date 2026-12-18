import React, { useState, useEffect } from "react";
import { NavLink, Link, withRouter } from "react-router-dom";

const curriculumLinks = [
  { label: 'Work Experience', to: '/resume' },
  { label: 'Academic', to: '/resume' },
  { label: 'Skills', to: '/resume' },
];

function Navigation() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Escape closes the menu, even when it was opened by hovering
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="topbar">
      <h2>Vitor Seabra Sansão</h2>
      <nav>
        <ul className="main-nav">
          <li><NavLink exact className="nav-link" activeClassName="active" to="/">Me</NavLink></li>

          <li
            className={`nav-dropdown${open ? ' open' : ''}`}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={close}
            onFocus={() => setOpen(true)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
          >
            <NavLink exact className="nav-link" activeClassName="active" to="/resume" onClick={close}>Curriculum</NavLink>
            <ul className="dropdown-menu">
              {curriculumLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} onClick={close}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </li>

          <li><NavLink exact className="nav-link" activeClassName="active" to="/projects">Projects</NavLink></li>
        </ul>
      </nav>
    </div>
  );
}

export default withRouter(Navigation);