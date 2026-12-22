import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Code2, Menu, X, Flame } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

const NAV_ITEMS = [
  { to: '/courses', label: 'Courses' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/practice', label: 'Practice' },
  { to: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { overallStats, getContinueTarget } = useProgress();
  const continueTarget = getContinueTarget();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" aria-label="CodeNest Home">
            <span className="brand-mark">
              <Code2 size={20} strokeWidth={2.4} />
            </span>
            <span>
              Code<span className="brand-accent">Nest</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/dashboard" className="nav-progress-pill" title="Your learning progress">
              <Flame size={14} />
              <span>
                {overallStats.completedCount}/{overallStats.totalLessons} done
              </span>
            </Link>
            <Link
              to={`/learn/${continueTarget.course.id}/${continueTarget.lesson.id}`}
              className="btn btn-primary btn-sm"
            >
              {overallStats.completedCount > 0 ? 'Continue' : 'Start Free'}
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Home
        </NavLink>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
        <div style={{ marginTop: 12, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
          <Link
            to={`/learn/${continueTarget.course.id}/${continueTarget.lesson.id}`}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            {overallStats.completedCount > 0 ? 'Continue Learning' : 'Start Learning'}
          </Link>
        </div>
      </div>
    </>
  );
}
