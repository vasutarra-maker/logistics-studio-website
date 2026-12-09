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
            <Link to="/">Home</Link> / <span>Company &amp; Story</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 840, marginBottom: 16 }}>
            Orchestrating People, AI Agents, and Systems Across Freight
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 700, margin: 0 }}>
            What started in Visakhapatnam as a logistics engineering team inside the Imaginnovate group (founded 2013) has grown into an AI-native studio of 400+ developers taking manual work out of freight from partner to payment—led by Founder &amp; CEO Krishna Vattipalli.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-3" style={{ marginBottom: 32 }}>
            <div className="surface-card">
              <div className="h1" style={{ color: 'var(--color-brand)' }}>2013</div>
              <div className="h6">Imaginnovate Founded · Visakhapatnam</div>
              <p className="body-small text-muted" style={{ margin: 0 }}>
                Started in Visakhapatnam, India, growing into a 400+ developer group serving 6 US enterprise logistics clients and delivering a TIE Kinetix-to-Cleo EDI migration a month early.
              </p>
            </div>
            <div className="surface-card">
              <div className="h1" style={{ color: 'var(--color-secondary)' }}>11 Agents</div>
              <div className="h6">AI-Native Freight Studio (2026)</div>
              <p className="body-small text-muted" style={{ margin: 0 }}>
                Specialised agents inside Orchestration Studio read rate cons, call carriers, book docks, match PODs, and escalate risky decisions under Guardrail Engine rules.
              </p>
            </div>
            <div className="surface-card">
              <div className="h1" style={{ color: 'var(--color-brand)' }}>6 Values</div>
              <div className="h6">Do Right · Ship · Speak Freight</div>
              <p className="body-small text-muted" style={{ margin: 0 }}>
                Do the right thing · Ship it · Speak freight · Stay curious · Make customers win · Do more with less. Built for dispatchers, pricing desks, EDI analysts, and warehouse leads.
              </p>
            </div>
          </div>

          <h2 className="h3" style={{ marginBottom: 16 }}>Group Scale &amp; Freight Platform Highlights</h2>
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
              See Your Freight, Orchestrated <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
