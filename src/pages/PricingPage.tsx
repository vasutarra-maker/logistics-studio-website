import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import './SubPages.css';

const MODELS = [
  {
    name: 'Project',
    subtitle: 'Enterprise (2–6+ mos) · Middleware (6–12 wks)',
    desc: 'Delivered end-to-end by our team with clear milestones—custom TMS modules, hub-and-spoke API layers, or EDI migrations.',
    goodFor: 'Enterprise Services, Integration Services, partner onboarding waves, or a TIE Kinetix-to-Cleo migration.',
    features: ['Fixed scope & timeline', 'Complete map & API architecture', 'End-to-end compliance & load testing'],
  },
  {
    name: 'Dedicated Team',
    subtitle: '400+ Engineers · Embedded With Your Desk',
    desc: 'Engineers and AI builders who already speak freight, embedded alongside your product and operations teams.',
    goodFor: 'Ongoing custom TMS/WMS platforms, Orchestration Studio workflows, and custom freight agents.',
    features: ['Logistics-native engineers', 'React, Node.js, Spring Boot, .NET & Python', 'Shadow-mode agent rollouts'],
    highlighted: true,
  },
  {
    name: 'Managed Service',
    subtitle: 'EDI Services (2 weeks to ongoing) & Operations',
    desc: 'We own your EDI operations and integration layer—partner onboarding, Cleo/BizTalk mapping, monitoring, and support.',
    goodFor: '24/7 X12/EDIFACT transaction monitoring, certificate management, and production exception handling.',
    features: ['Named EDI specialist team', 'AI-assisted partner spec review', 'Active production SLA monitoring'],
  },
];

export function PricingPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Engagement Models</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 820, marginBottom: 16 }}>
            Project, Dedicated Team, or Managed Service
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 680, margin: 0 }}>
            Whether scoping a focused AI agent pilot, custom Enterprise TMS modules, EDI Services, or webMethods &amp; MuleSoft Integration Services.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-3">
            {MODELS.map((m) => (
              <div
                key={m.name}
                className="surface-card"
                style={
                  m.highlighted
                    ? { background: 'var(--color-band)', color: '#fff', borderColor: 'var(--color-secondary)' }
                    : undefined
                }
              >
                <span className="body-small" style={{ color: m.highlighted ? 'var(--color-secondary)' : 'var(--color-brand)', fontWeight: 700 }}>
                  {m.subtitle}
                </span>
                <h2 className="h4" style={{ color: m.highlighted ? '#fff' : undefined }}>{m.name}</h2>
                <p className="body-small" style={{ opacity: 0.85, margin: 0 }}>{m.desc}</p>
                <div className="body-small" style={{ opacity: 0.75, paddingTop: 8 }}>
                  <strong>Best for:</strong> {m.goodFor}
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  {m.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                      <Check size={16} color={m.highlighted ? 'var(--color-secondary)' : 'var(--color-brand)'} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={m.highlighted ? 'btn-brand' : 'btn-outline'}
                  style={m.highlighted ? { backgroundColor: 'var(--color-secondary)' } : undefined}
                >
                  Discuss {m.name} <ArrowUpRight size={17} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
