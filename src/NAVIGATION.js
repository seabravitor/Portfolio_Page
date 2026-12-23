import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, withRouter } from "react-router-dom";
import curriculo from './Assets/CV_Vitor_Seabra_Sansao_PM_PO.pdf';
import downloadIcon from './Assets/curriculum-vitae.png';

const curriculumLinks = [
  { label: 'Professional Career', to: '/resume#work' },
  { label: 'Academic History', to: '/resume#academic' },
  { label: 'Skills & Certificates', to: '/resume#additional' },
];

function Navigation({ location }) {
  const [open, setOpen] = useState(false);   // desktop hover dropdown
  const [menu, setMenu] = useState(false);   // mobile hamburger panel
  const ref = useRef(null);
  const close = () => { setOpen(false); setMenu(false); };

  // Close the mobile panel whenever the page or the #section changes
  useEffect(() => { setMenu(false); }, [location.pathname, location.hash]);

  // Escape closes everything; a tap outside closes the mobile panel
  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); setMenu(false); } };
    const onOutside = (e) => { if (ref.current && !ref.current.contains(e.target)) setMenu(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
    };
  }, [open, menu]);

  return (
    <div className="topbar" ref={ref}>
      <h2>Vitor Seabra Sansão</h2>

      <button
        type="button"
        className={`menu-toggle${menu ? ' is-open' : ''}`}
        aria-label={menu ? 'Close menu' : 'Open menu'}
        aria-expanded={menu}
        aria-controls="site-nav"
        onClick={() => setMenu((m) => !m)}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <nav id="site-nav" className={`site-nav${menu ? ' open' : ''}`}>
        <ul className="main-nav">
          <li>
            <NavLink exact className="nav-link" activeClassName="active" to="/" onClick={close}>
              Me
            </NavLink>
          </li>

          <li
            className={`nav-dropdown${open ? ' open' : ''}`}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
          >
            <NavLink exact className="nav-link" activeClassName="active" to="/resume" onClick={close}>
              Curriculum
            </NavLink>
            <ul className="dropdown-menu">
              {curriculumLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} onClick={close}>{item.label}</Link>
                </li>
              ))}
              <li>
                <a
                  className="download-cv"
                  href={curriculo}
                  download="CV_Vitor_Seabra_Sansao_PM_PO.pdf"
                  onClick={close}
                >
                  <span>Download CV</span>
                  <img src={downloadIcon} alt="" className="download-icon" />
                </a>
              </li>
            </ul>
          </li>

          <li>
            <NavLink exact className="nav-link" activeClassName="active" to="/projects" onClick={close}>
              Projects
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default withRouter(Navigation);