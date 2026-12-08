import { Link } from 'react-router-dom';
import './SubPages.css';

export function LegalPage() {
  const title = 'Master Services Terms';

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>{title}</span>
          </div>
          <h1 className="h1">{title}</h1>
        </div>
      </section>
      <section className="section-wrapper">
        <div className="container">
          <div style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p className="text-muted" style={{ margin: 0 }}>
              These Master Services Terms define the general framework under which Logistics Studio delivers EDI
              services, trading partner onboarding, custom TMS/WMS/ERP integrations, AI &amp; automation solutions,
              legacy platform migrations, and 24/7 managed support. Specific scope, deliverables, SLAs, and pricing are
              governed by individual Statements of Work.
            </p>
            <p className="text-muted" style={{ margin: 0 }}>
              Whether you engage us under a Project (Fixed Scope), Dedicated Team, or Managed Service model, all work
              is executed by domain-specialized logistics engineers.
            </p>
            <p className="text-muted" style={{ margin: 0 }}>
              For any legal or terms inquiries, please contact{' '}
              <a href="mailto:info@logisticsstudio.com" style={{ color: 'var(--color-brand)', fontWeight: 500 }}>
                info@logisticsstudio.com
              </a>{' '}
              or call{' '}
              <a href="tel:+12162937917" style={{ color: 'var(--color-brand)', fontWeight: 500 }}>
                +1(216) 293 7917
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
