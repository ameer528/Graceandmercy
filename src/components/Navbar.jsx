
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const links = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Academics', path: '/academics' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News', path: '/news' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Akobo, Ibadan, Oyo State, Nigeria</span>
          <span>Nursery · Primary · Secondary</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <div className="brand-symbol">G<span>&</span>M</div>
            <div className="brand-text">
              <strong>Grace & Mercy</strong>
              <small>SCHOOL</small>
            </div>
          </Link>

          <nav className={open ? 'nav-menu open' : 'nav-menu'}>
            {links.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="nav-apply"
              onClick={() => setOpen(false)}
            >
              Contact Us <ChevronDown size={14} />
            </Link>
          </nav>

          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
