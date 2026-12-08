import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PLATFORM_RATINGS, RECOGNITION_BADGES } from '../data/siteData';
import './SubPages.css';

export function AboutPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Why LogisticsStudio</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 840, marginBottom: 16 }}>
            For 14 Years, LogisticsStudio Has Built Technology for One Industry Only — Logistics
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 700, margin: 0 }}>
            We work with 3PLs, freight forwarders, warehouse operators, and last-mile carriers. Our 400-engineer team knows the code and knows how a load tender, an ASN, or a freight invoice moves through a business.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-3" style={{ marginBottom: 32 }}>
            <div className="surface-card">
              <div className="h1" style={{ color: 'var(--color-brand)' }}>14 Yrs</div>
              <div className="h6">Logistics Only</div>
              <p className="body-small text-muted" style={{ margin: 0 }}>We don’t split our attention across banking, retail, or healthcare. Every lesson comes from logistics.</p>
            </div>
            <div className="surface-card">
              <div className="h1" style={{ color: 'var(--color-secondary)' }}>400+</div>
              <div className="h6">Domain Engineers</div>
              <p className="body-small text-muted" style={{ margin: 0 }}>Engineers who understand freight, warehousing, and EDI as well as they understand code.</p>
            </div>
            <div className="surface-card">
              <div className="h1" style={{ color: 'var(--color-brand)' }}>10 Areas</div>
              <div className="h6">Full EDI Lifecycle</div>
              <p className="body-small text-muted" style={{ margin: 0 }}>Strategy, onboarding, mapping, integration, connectivity, testing, support, managed service, and migration.</p>
            </div>
          </div>

          <h2 className="h3" style={{ marginBottom: 16 }}>EDI Platforms We Run in Production</h2>
          <div className="cards-grid-2" style={{ marginBottom: 24 }}>
            {PLATFORM_RATINGS.map((p) => (
              <div key={p.name} className="surface-card">
                <span className="body-small text-muted">{p.name}</span>
                <div className="h3">{p.rating}</div>
                <span className="body-small text-muted">{p.reviews}</span>
              </div>
            ))}
          </div>

          <div className="cards-grid-3">
            {RECOGNITION_BADGES.map((b) => (
              <div key={b.title + b.subtitle} className="surface-card">
                <span className="body-small" style={{ color: 'var(--color-brand)', fontWeight: 700 }}>{b.org}</span>
                <div className="h6">{b.title}</div>
                <span className="body-small text-muted">{b.subtitle}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <Link to="/contact" className="btn-brand">
              Talk to Our Logistics Team <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
