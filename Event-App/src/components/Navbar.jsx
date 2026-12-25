import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand">
          <span className="brand-title">EDITION</span>
          <span className="issue-badge mono">NO. 04</span>
        </Link>

        <div className="nav-links mono">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            EVENTS
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            CREATE
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            ABOUT
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
