import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Eye, Heart } from 'lucide-react';
import { DESIGN_PROJECTS } from '../data/siteData';
import './SubPages.css';

export function DesignProjectsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [category, setCategory] = useState('All');

  if (slug) {
    const project = DESIGN_PROJECTS.find((p) => p.slug === slug) || DESIGN_PROJECTS[0];
    return (
      <div>
        <section className="page-hero">
          <div className="container page-hero-split">
            <div>
              <div className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/design-projects">Platform Architecture</Link> / <span>{project.title}</span>
              </div>
              <span className="tag-pill" style={{ marginBottom: 12 }}>{project.category}</span>
              <h1 className="h1" style={{ maxWidth: 680, marginBottom: 12 }}>{project.title}</h1>
              <p className="body-large text-muted" style={{ maxWidth: 620, margin: 0 }}>{project.description}</p>
            </div>
            <div
              className="page-hero-media"
              style={{
                background: project.gradient,
                minHeight: 240,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
                color: '#fff',
                textAlign: 'center',
              }}
            >
              <div style={{ background: 'rgba(3,3,15,0.45)', backdropFilter: 'blur(12px)', padding: 22, borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.18)' }}>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#98e8fc', marginBottom: 8 }}>
                  {project.category} Showcase
                </div>
                <div className="h5" style={{ color: '#fff', marginBottom: 6 }}>{project.title}</div>
                <p className="body-small" style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>{project.description}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                {project.tags.map((t) => (
                  <span key={t} className="tag-pill">{t}</span>
                ))}
              </div>
              <Link to="/contact" className="btn-brand">
                Request Similar Design <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const categories = ['All', 'EDI Architecture', 'TMS / WMS', 'AI & Forecasting', 'Modernization', 'Sustainability'];
  const filtered = category === 'All' ? DESIGN_PROJECTS : DESIGN_PROJECTS.filter((p) => p.category === category);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Platform Architecture</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 780, marginBottom: 16 }}>
            Orchestration Studio &amp; Freight Architecture
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 660, margin: 0 }}>
            Blueprints for the 11-agent pipeline, Rate Negotiator &amp; Capacity Matcher desk, Dock Scheduler, Load 9991 domain lifecycle, and hub-and-spoke API middleware.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="filter-bar">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`filter-pill ${category === c ? 'is-active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="cards-grid-3">
            {filtered.map((p) => (
              <Link key={p.slug} to={`/design-projects/${p.slug}`} className="surface-card" style={{ padding: 18 }}>
                <div
                  style={{
                    background: p.gradient,
                    borderRadius: 'var(--radius-sm)',
                    height: 220,
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 18,
                  }}
                >
                  <span className="tag-pill" style={{ background: 'rgba(3,3,15,0.72)', color: '#fff', border: 'none' }}>
                    {p.category}
                  </span>
                </div>
                <h2 className="h6" style={{ fontSize: 18 }}>{p.title}</h2>
                <p className="body-small text-muted" style={{ margin: 0, flex: 1 }}>{p.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: 'var(--color-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Heart size={14} /> {p.likes}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Eye size={14} /> {p.views}</span>
                  </span>
                  <span style={{ color: 'var(--color-brand)', fontWeight: 600 }}>View →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
