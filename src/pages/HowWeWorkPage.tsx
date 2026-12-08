import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './SubPages.css';

const STAGES = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We learn your operation, trading partners, ERP/WMS/TMS systems, and pain points.',
  },
  {
    num: '02',
    title: 'Plan',
    desc: 'We agree on scope, priorities, timeline, and how success will be measured.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'We deliver maps, integrations, and software in short cycles, so you see progress early.',
  },
  {
    num: '04',
    title: 'Test and go live',
    desc: 'We test with your trading partners and real-world data, then go live with close production support.',
  },
  {
    num: '05',
    title: 'Support and improve',
    desc: 'We stay on to monitor, fix, and improve—either as a managed EDI service or alongside your team.',
  },
];

export function HowWeWorkPage({ isAnalytics = false }: { isAnalytics?: boolean }) {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>{isAnalytics ? 'EDI Assessment' : 'How we work'}</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 820, marginBottom: 16 }}>
            {isAnalytics
              ? 'EDI Strategy & Assessment'
              : 'Five Steps From Discovery to Live Operations'}
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 680, margin: 0 }}>
            Most LogisticsStudio engagements follow the same five steps—whether onboarding trading partners, migrating off BizTalk, or building a custom TMS.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-3">
            {STAGES.map((s) => (
              <div key={s.num} className="surface-card">
                <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-brand)' }}>{s.num}</span>
                <h2 className="h5">{s.title}</h2>
                <p className="text-muted body-small" style={{ margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28, textAlign: 'center' }}>
            <Link to="/contact" className="btn-brand">
              Start Discovery <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
