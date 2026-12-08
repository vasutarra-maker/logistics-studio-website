import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import './SubPages.css';

export function CasesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [filter, setFilter] = useState('all');

  if (slug) {
    const c = CASE_STUDIES.find((item) => item.slug === slug) || CASE_STUDIES[0];
    return (
      <div>
        <section className="page-hero-band">
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link> / <Link to="/cases">Cases</Link> / <span>{c.client}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              {c.tags.map((t) => (
                <span key={t} className="tag-pill">{t}</span>
              ))}
            </div>
            <h1 className="h1" style={{ color: '#fff', maxWidth: 860, marginBottom: 18 }}>
              {c.title}
            </h1>
            <p className="body-large" style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 700, margin: 0 }}>
              {c.summary}
            </p>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container">
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 28, border: '1px solid rgba(3,3,15,0.1)' }}>
              <img
                src={c.theme === 'dark' ? c.imageDark : c.imageLight}
                alt={c.client}
                style={{ width: '100%', maxHeight: 420, objectFit: 'cover' }}
              />
            </div>

            <div className="detail-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <h2 className="h4" style={{ marginBottom: 12 }}>The Challenge</h2>
                  <p className="text-muted" style={{ margin: 0 }}>{c.challenge}</p>
                </div>
                <div>
                  <h2 className="h4" style={{ marginBottom: 12 }}>Our Solution</h2>
                  <p className="text-muted" style={{ margin: 0 }}>{c.solution}</p>
                </div>
                <div>
                  <h2 className="h4" style={{ marginBottom: 16 }}>Key Results</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {c.results.map((r) => (
                      <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <CheckCircle2 size={20} color="var(--color-brand)" />
                        <span style={{ fontWeight: 500 }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="sidebar-box">
                <h3 className="h5" style={{ marginBottom: 20 }}>Project Info</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
                  <div>
                    <div className="body-small text-muted">Client</div>
                    <div style={{ fontWeight: 600 }}>{c.client}</div>
                  </div>
                  <div>
                    <div className="body-small text-muted">Industry</div>
                    <div style={{ fontWeight: 600 }}>{c.industry}</div>
                  </div>
                  <div>
                    <div className="body-small text-muted">Duration</div>
                    <div style={{ fontWeight: 600 }}>{c.duration}</div>
                  </div>
                  <div>
                    <div className="body-small text-muted">Team</div>
                    <div style={{ fontWeight: 600 }}>{c.teamSize}</div>
                  </div>
                  <div>
                    <div className="body-small text-muted" style={{ marginBottom: 8 }}>Tech Stack</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {c.stack.map((tech) => (
                        <span key={tech} className="tag-pill" style={{ background: '#fff' }}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <Link to="/contact" className="btn-brand" style={{ width: '100%' }}>
                  Build Similar Project <ArrowUpRight size={18} />
                </Link>
              </aside>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const tags = ['all', 'EDI', 'WMS', 'TMS', 'BizTalk', 'AI'];
  const filtered = filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.tags.includes(filter));

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Cases</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 780, marginBottom: 16 }}>
            Case Studies & Success Stories
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 660, margin: 0 }}>
            300+ web and mobile products delivered for startups and global enterprises since 2007.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="filter-bar">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                className={`filter-pill ${filter === t ? 'is-active' : ''}`}
                onClick={() => setFilter(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div className="cards-grid-2">
            {filtered.map((c) => (
              <Link
                key={c.slug}
                to={`/cases/${c.slug}`}
                className={`home-case-card ${c.theme === 'dark' ? 'is-dark' : ''}`}
              >
                <div className="home-case-img">
                  <img src={c.theme === 'dark' ? c.imageDark : c.imageLight} alt={c.client} loading="lazy" />
                </div>
                <div className="home-case-body">
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-brand)', textTransform: 'uppercase' }}>
                    {c.client} • {c.industry}
                  </span>
                  <h2 className="h5">{c.title}</h2>
                  <p className="body-small" style={{ margin: 0, opacity: 0.78 }}>{c.summary}</p>
                  <div className="home-case-tags">
                    {c.tags.map((t) => (
                      <span key={t} className="tag-pill">{t}</span>
                    ))}
                  </div>
                  <span className="underlined-link" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                    View Case Study <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
