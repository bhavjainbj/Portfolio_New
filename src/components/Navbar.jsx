import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const links = [
  { label: '01. About',      path: '/' },
  { label: '02. Experience', path: '/experience' },
  { label: '03. Projects',   path: '/projects' },
  { label: '04. Skills',     path: '/skills' },
  { label: '05. Contact',    path: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <>
      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0;
          height: var(--nav-h);
          z-index: 1000;
          display: flex; align-items: center;
          padding: 0 40px;
          transition: background 0.4s, border-color 0.4s, backdrop-filter 0.4s;
        }
        .navbar.scrolled {
          background: rgba(4,5,7,0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0,255,179,0.08);
        }
        .nav-logo {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--neon);
          letter-spacing: 0.1em;
          margin-right: auto;
          display: flex; align-items: center; gap: 10px;
        }
        .nav-logo-bracket { color: var(--text-muted); }
        .nav-links {
          display: flex; align-items: center; gap: 8px;
          list-style: none;
        }
        .nav-links li a, .nav-links li button {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.04em;
          color: var(--text-muted);
          padding: 8px 14px;
          border-radius: 4px;
          transition: color 0.2s, background 0.2s;
          background: none;
          border: none;
          display: block;
        }
        .nav-links li button:hover, .nav-links li button.active {
          color: var(--neon);
          background: rgba(0,255,179,0.06);
        }
        .nav-links li button.active { color: var(--neon); }
        .nav-cta {
          margin-left: 16px;
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 8px 18px;
          border: 1px solid var(--neon);
          color: var(--neon);
          border-radius: 4px;
          background: none;
          transition: all 0.2s;
        }
        .nav-cta:hover { background: rgba(0,255,179,0.08); box-shadow: 0 0 20px rgba(0,255,179,0.15); }
        .hamburger {
          display: none;
          flex-direction: column; gap: 5px;
          background: none; border: none; padding: 4px;
        }
        .hamburger span {
          display: block; width: 24px; height: 1.5px;
          background: var(--text);
          transition: all 0.3s;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }
        .mobile-menu {
          display: none;
          position: fixed; inset: 0; top: var(--nav-h);
          background: rgba(4,5,7,0.97);
          backdrop-filter: blur(20px);
          z-index: 999;
          flex-direction: column;
          align-items: center; justify-content: center;
          gap: 8px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu button {
          font-family: var(--font-mono);
          font-size: 20px;
          color: var(--text-dim);
          background: none; border: none;
          padding: 16px 40px;
          transition: color 0.2s;
        }
        .mobile-menu button:hover, .mobile-menu button.active { color: var(--neon); }
        @media (max-width: 768px) {
          .navbar { padding: 0 20px; }
          .nav-links, .nav-cta { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">
          <span className="nav-logo-bracket">[</span>
          AR.dev
          <span className="nav-logo-bracket">]</span>
        </div>
        <ul className="nav-links">
          {links.map(link => (
            <li key={link.path}>
              <button
                className={location.pathname === link.path ? 'active' : ''}
                onClick={() => navigate(link.path)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="nav-cta btn" onClick={() => navigate('/contact')}>
          Hire Me →
        </button>
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map(link => (
          <button
            key={link.path}
            className={location.pathname === link.path ? 'active' : ''}
            onClick={() => navigate(link.path)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}
