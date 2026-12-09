import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Footer.css';

const FooterPhysics = lazy(() => import('./FooterPhysics').then((m) => ({ default: m.FooterPhysics })));

export function Footer() {
  const { pathname } = useLocation();
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    const syncYear = () => {
      const current = new Date().getFullYear();
      setYear((prev) => (prev === current ? prev : current));
    };
    window.addEventListener('focus', syncYear);
    document.addEventListener('visibilitychange', syncYear);
    return () => {
      window.removeEventListener('focus', syncYear);
      document.removeEventListener('visibilitychange', syncYear);
    };
  }, []);

  return (
    <footer className="site-footer">
      <Suspense fallback={null}>
        <FooterPhysics key={pathname} />
      </Suspense>
      <div className="container">
        <div className="footer-talk-wrap">
          <Link to="/contact" className="footer-talk-link">
            <span>Talk to Us</span>
            <svg
              className="footer-talk-wave"
              viewBox="0 0 260 14"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 7C10.5 2 19 2 27.5 7C36 12 44.5 12 53 7C61.5 2 70 2 78.5 7C87 12 95.5 12 104 7C112.5 2 121 2 129.5 7C138 12 146.5 12 155 7C163.5 2 172 2 180.5 7C189 12 197.5 12 206 7C214.5 2 223 2 231.5 7C240 12 248.5 12 258 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </Link>
        </div>

        <div className="footer-grid">
          <div>
            <h3 className="footer-heading">AI &amp; Automation</h3>
            <ul className="footer-links">
              <li><Link to="/services/loadboard-management-agent" className="footer-link">Freight Operations</Link></li>
              <li><Link to="/services/invoice-processing-agent" className="footer-link">Finance &amp; Back Office</Link></li>
              <li><Link to="/services/chat-bot" className="footer-link">Conversation &amp; Insight</Link></li>
              <li><Link to="/services/agentic-ai-solutions" className="footer-link">Build &amp; Automate</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Engineering &amp; Integration</h3>
            <ul className="footer-links">
              <li><Link to="/services/enterprise-solutions" className="footer-link">Enterprise Solutions</Link></li>
              <li><Link to="/services/integration-edi" className="footer-link">Integration &amp; EDI</Link></li>
              <li><Link to="/services/mobile-development" className="footer-link">Mobile Development</Link></li>
              <li><Link to="/services/technology-support" className="footer-link">Technology &amp; Support</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Company &amp; Process</h3>
            <ul className="footer-links">
              <li><Link to="/how-we-work" className="footer-link">How We Work</Link></li>
              <li><Link to="/pricing" className="footer-link">Engagement Models</Link></li>
              <li><Link to="/how-we-work" className="footer-link">5-Step Delivery Process</Link></li>
              <li><Link to="/about" className="footer-link">Why LogisticsStudio</Link></li>
              <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Who We Serve</h3>
            <ul className="footer-links">
              <li><Link to="/expertise/3pls-freight-forwarders" className="footer-link">3PL s</Link></li>
              <li><Link to="/expertise/3pls-freight-forwarders" className="footer-link">Freight Forwarders</Link></li>
              <li><Link to="/expertise/warehouse-operators" className="footer-link">Warehouse Operators</Link></li>
              <li><Link to="/expertise/truckload-ltl-carriers" className="footer-link">Last-Mile Carriers</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-info-strip">
          <Link to="/" className="footer-brand" aria-label="Logistics Studio Home">
            <div className="footer-brand-top">
              <svg width="26" height="26" viewBox="0 0 34 34" fill="none" aria-hidden="true">
                <path d="M2 2H32V32H20V14H2V2Z" fill="#1368f6" />
                <rect x="2" y="18" width="14" height="14" fill="#f2652f" />
              </svg>
              <span className="footer-brand-name">
                <span>Logistics</span>
                <span>Studio</span>
              </span>
            </div>
            <span className="footer-brand-tagline">Innovate, Automate &amp; Predict</span>
          </Link>

          <div className="footer-info-item">
            <span className="footer-contact-label">Domain &amp; Scale</span>
            <span className="footer-info-value">14 Years · 400+ Engineers</span>
          </div>

          <div className="footer-info-item">
            <span className="footer-contact-label">Direct Contact</span>
            <a href="mailto:info@logisticsstudio.com" className="footer-contact-value">
              info@logisticsstudio.com
            </a>
            <a href="tel:+12162937917" className="footer-contact-subvalue">
              +1 (216) 293 7917
            </a>
          </div>

          <div className="footer-info-item">
            <span className="footer-contact-label">Engagement Models</span>
            <Link to="/pricing" className="footer-info-subtext">
              Project · Dedicated Team · Managed Service
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {year} Logistics Studio — Innovate, Automate &amp; Predict. All rights reserved.</div>
          <div className="footer-legal-links">
            <Link to="/offer" className="footer-link">Master Services Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
