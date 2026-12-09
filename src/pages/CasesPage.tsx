import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Play, X } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import logisticsFinalVideo from '../assets/Logistics_Studio final version.mp4';
import './SubPages.css';

export function CasesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [filter, setFilter] = useState('all');
  const [activeVideoSrc, setActiveVideoSrc] = useState<string | null>(null);

  if (slug) {
    const c = CASE_STUDIES.find((item) => item.slug === slug) || CASE_STUDIES[0];
    return (
      <div>
        <section className="page-hero-band">
          <div className="container page-hero-split">
            <div>
              <div className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/cases">Cases</Link> / <span>{c.client}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                {c.tags.map((t) => (
                  <span key={t} className="tag-pill">{t}</span>
                ))}
              </div>
              <h1 className="h1" style={{ color: '#fff', maxWidth: 680, marginBottom: 12 }}>
                {c.title}
              </h1>
              <p className="body-large" style={{ color: 'rgba(255,255,255,0.78)', maxWidth: 640, margin: 0 }}>
                {c.summary}
              </p>
            </div>
            <div className="page-hero-media">
              <img
                src={c.theme === 'dark' ? c.imageDark : c.imageLight}
                alt={c.client}
              />
            </div>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container">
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

  const tags = ['all', 'EDI Services', 'Order Creator', 'Integration Services', 'Document Reader'];
  const filtered = filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.tags.includes(filter));

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Cases</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 780, marginBottom: 16 }}>
            Freight Workflows &amp; Live Outcomes
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 660, margin: 0 }}>
            From completing a US 3PL TIE Kinetix-to-Cleo migration a month early to booking Load L-48291 in 4 min 12 s with zero fields retyped.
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

          <div className="cases-clients-grid">
            {filtered.map((c) => {
              return (
                <div key={c.slug} className="cases-client-cell cases-story-cell">
                  <Link to={`/cases/${c.slug}`} className="cases-story-thumb-link">
                    <img
                      src={c.theme === 'dark' ? c.imageDark : c.imageLight}
                      alt={c.client}
                      className="cases-story-thumb"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>

                  <div className="cases-story-content">
                    <span className="cases-story-meta">
                      {c.client} • {c.industry}
                    </span>
                    <Link to={`/cases/${c.slug}`} className="cases-story-title">
                      {c.title}
                    </Link>
                    <div className="cases-story-tags">
                      {c.tags.map((t) => (
                        <span key={t} className="tag-pill">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="cases-cell-actions">
                    <button
                      type="button"
                      onClick={() => setActiveVideoSrc(logisticsFinalVideo)}
                      className="cases-client-arrow"
                      aria-label={`Watch ${c.client} Video`}
                      title="Watch Video"
                      data-label="Video"
                    >
                      <Play size={12} fill="currentColor" />
                    </button>
                    <Link
                      to={`/cases/${c.slug}`}
                      className="cases-client-arrow"
                      aria-label={`View ${c.client} Case Study`}
                      title="View Case Study"
                      data-label="Case Study"
                    >
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {activeVideoSrc && (
        <div className="cases-video-backdrop" onClick={() => setActiveVideoSrc(null)}>
          <div className="cases-video-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cases-video-logo" aria-label="Logistics Studio">
              <svg width="20" height="20" viewBox="0 0 34 34" fill="none" aria-hidden="true">
                <path d="M2 2H32V32H20V14H2V2Z" fill="#1368f6" />
                <rect x="2" y="18" width="14" height="14" fill="#f2652f" />
              </svg>
            </div>
            <button
              type="button"
              className="cases-video-close"
              onClick={() => setActiveVideoSrc(null)}
              aria-label="Close video"
            >
              <X size={18} />
            </button>
            <video
              key={activeVideoSrc}
              className="cases-video-player"
              src={activeVideoSrc}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </div>
  );
}
