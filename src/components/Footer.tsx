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
            <h3 className="footer-heading">Platform &amp; Agents</h3>
            <ul className="footer-links">
              <li><Link to="/services/agentic-ai-solutions" className="footer-link">Orchestration Studio</Link></li>
              <li><Link to="/services/email-to-order-agent" className="footer-link">Order Creator &amp; Document Reader</Link></li>
              <li><Link to="/services/intelligent-pricing-engine" className="footer-link">Rate Negotiator &amp; Capacity</Link></li>
              <li><Link to="/services/voice-agents" className="footer-link">Voice &amp; Messaging Assistant</Link></li>
              <li><Link to="/services/mobile-development" className="footer-link">Dock Scheduler &amp; Status Tracker</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Solutions by Seat</h3>
            <ul className="footer-links">
              <li><Link to="/expertise/3pls-freight-forwarders" className="footer-link">Freight Brokers &amp; 3PLs</Link></li>
              <li><Link to="/expertise/truckload-ltl-carriers" className="footer-link">Truckload &amp; LTL Carriers</Link></li>
              <li><Link to="/expertise/retail-supply-chain" className="footer-link">Shippers</Link></li>
              <li><Link to="/expertise/warehouse-operators" className="footer-link">Warehouses &amp; 3PLs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Engineering &amp; Stack</h3>
            <ul className="footer-links">
              <li><Link to="/services/enterprise-solutions" className="footer-link">Enterprise Services</Link></li>
              <li><Link to="/services/integration-edi" className="footer-link">EDI Services</Link></li>
              <li><Link to="/services/technology-support" className="footer-link">Integration Services</Link></li>
              <li><Link to="/technologies" className="footer-link">TMS, APIs &amp; MCP Stack</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><Link to="/about" className="footer-link">Company &amp; Story</Link></li>
              <li><Link to="/how-we-work" className="footer-link">How Orchestration Works</Link></li>
              <li><Link to="/pricing" className="footer-link">Engagement Models</Link></li>
              <li><Link to="/design-projects" className="footer-link">Platform Architecture</Link></li>
              <li><Link to="/contact" className="footer-link">Get In Touch</Link></li>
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
            <span className="footer-brand-tagline">The orchestration studio for freight.</span>
          </Link>

          <div className="footer-info-item">
            <span className="footer-contact-label">An Imaginnovate Company</span>
            <span className="footer-info-value">Founded 2013 · 400+ Engineers · 11 AI Agents</span>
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
            <span className="footer-contact-label">Built for Freight</span>
            <Link to="/pricing" className="footer-info-subtext">
              Project · Dedicated Team · Managed Service
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {year} Logistics Studio, an Imaginnovate company. All rights reserved.</div>
          <div className="footer-legal-links">
            <Link to="/offer" className="footer-link">Built for freight. Ready for what comes next.</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
