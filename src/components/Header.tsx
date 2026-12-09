import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { SERVICE_MEGA_MENU } from '../data/siteData';
import './Header.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="header-logo" aria-label="Logistics Studio Home" style={{ gap: 10 }}>
            <svg width="38" height="38" viewBox="0 0 34 34" fill="none" aria-hidden="true">
              <path d="M2 2H32V32H20V14H2V2Z" fill="#002ca0" />
              <rect x="2" y="18" width="14" height="14" fill="#f2652f" />
            </svg>
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                color: '#1368f6',
                lineHeight: 0.96,
                letterSpacing: '-0.03em',
                fontSize: 20,
              }}
            >
              <span style={{ fontWeight: 500 }}>Logistics</span>
              <span style={{ fontWeight: 300 }}>Studio</span>
            </span>
          </Link>

          <nav className="header-nav" aria-label="Primary Navigation">
            <button
              type="button"
              className={`header-nav-item ${megaOpen ? 'active' : ''}`}
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
            >
              Services
              <ChevronDown
                size={16}
                style={{
                  transform: megaOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            <NavLink to="/cases" className={({ isActive }) => `header-nav-item ${isActive ? 'active' : ''}`}>
              Solutions
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `header-nav-item ${isActive ? 'active' : ''}`}>
              About
            </NavLink>
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="btn-brand header-cta">
              Get In Touch
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {megaOpen && (
        <>
          <div className="mega-menu-backdrop" onClick={() => setMegaOpen(false)} />
          <div className="mega-menu" role="dialog" aria-label="Services Menu">
            <div className="container">
              <div className="mega-menu-grid">
                {SERVICE_MEGA_MENU.map((group) => (
                  <div key={group.category}>
                    <Link to={group.href} className="mega-menu-col-title">
                      {group.category}
                      <ArrowUpRight size={14} />
                    </Link>
                    <ul className="mega-menu-links">
                      {group.items.map((item) => (
                        <li key={item.href + item.label}>
                          <Link to={item.href} className="mega-menu-link">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mega-menu-footer">
                <span className="body-small text-muted">
                  The orchestration studio for freight — 11 specialized AI agents, EDI &amp; 400+ engineers.
                </span>
                <Link to="/services" className="underlined-link">
                  See all agents &amp; services <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </>
      )}

      {mobileOpen && (
        <div className="mobile-drawer">
          <div>
            <button
              type="button"
              className="mobile-nav-link"
              style={{ width: '100%', background: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer' }}
              onClick={() => setMobileServicesOpen((p) => !p)}
            >
              <span>Services</span>
              <ChevronDown
                size={18}
                style={{ transform: mobileServicesOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
              />
            </button>
            {mobileServicesOpen && (
              <div style={{ padding: '12px 0 8px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link to="/services" className="body-small" style={{ fontWeight: 600, color: 'var(--color-brand)' }}>
                  All Services
                </Link>
                {SERVICE_MEGA_MENU.map((g) => (
                  <Link key={g.category} to={g.href} className="body-small">
                    {g.category}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/cases" className="mobile-nav-link">Solutions</Link>
          <Link to="/about" className="mobile-nav-link">About</Link>
          <Link to="/contact" className="btn-brand" style={{ marginTop: 12 }}>
            Get In Touch
          </Link>
        </div>
      )}
    </>
  );
}
