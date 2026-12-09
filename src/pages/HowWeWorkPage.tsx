import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './SubPages.css';

const STAGES = [
  {
    num: '01',
    title: 'Model freight properly',
    desc: 'Orders, Loads, Drivers, Carriers, Stops, Equipment, and Customers live as first-class objects with a six-stage lifecycle from Tendered to Closed.',
  },
  {
    num: '02',
    title: 'Wrap, do not replace',
    desc: 'Connect your TMS, ERP, EDI, shared inboxes, phones, telematics, and portals once. Your TMS stays the source of truth with zero migration.',
  },
  {
    num: '03',
    title: 'Rules before autonomy',
    desc: 'Context Vault contracts and Guardrail Engine margin floors bound what agents can commit, pausing risky actions for a named human approver.',
  },
  {
    num: '04',
    title: 'Validate in shadow mode',
    desc: 'Agents read live tenders and check calls read-only first, comparing outputs side by side with your desk before tagged write-back turns on.',
  },
  {
    num: '05',
    title: 'Record everything',
    desc: 'Every run, reasoning trace, call transcript, EDI acknowledgement, and TMS write is logged—autonomous never means opaque.',
  },
];

export function HowWeWorkPage({ isAnalytics = false }: { isAnalytics?: boolean }) {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>{isAnalytics ? 'Platform Overview' : 'How Orchestration Works'}</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 820, marginBottom: 16 }}>
            {isAnalytics
              ? 'One Platform Behind Every Freight Decision'
              : 'From Inbox to Invoice, Hands Off'}
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 680, margin: 0 }}>
            Not a chatbot bolted onto a TMS. Orchestration Studio carries the workflow, 11 specialized agents do the work, Context Vault grounds them, and Guardrail Engine keeps people in control.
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
              Book a Walkthrough <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
