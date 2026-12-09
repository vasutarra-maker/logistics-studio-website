import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { TECHNOLOGIES } from '../data/siteData';
import './SubPages.css';

const TECH_IMAGE_MAP: Record<string, string> = {
  'biztalk-server': 'img/home/plat-legacy-migration.svg',
  cleo: 'img/home/eng-integration-edi.svg',
  'ibm-sterling': 'img/home/plat-x12-standards.svg',
  cdata: 'img/home/case-wms-tms-integration.jpg',
  'java-spring-boot': 'img/home/eng-enterprise-solutions.svg',
  'python-ibm-watsonx': 'img/home/ai-build-automate.svg',
  'react-mobile': 'img/home/eng-mobile-dev.svg',
  'ruby-on-rails-terraform': 'img/home/case-legacy-migration.jpg',
};

function getTechImage(slug: string): string {
  return `${import.meta.env.BASE_URL}${TECH_IMAGE_MAP[slug] || 'img/home/plat-x12-standards.svg'}`;
}

export function TechnologiesPage() {
  const { slug } = useParams<{ slug?: string }>();

  if (slug) {
    const tech = TECHNOLOGIES.find((t) => t.slug === slug) || TECHNOLOGIES[0];
    return (
      <div>
        <section className="page-hero-band">
          <div className="container page-hero-split">
            <div>
              <div className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/technologies">Technologies</Link> / <span>{tech.name}</span>
              </div>
              <span className="tag-pill" style={{ marginBottom: 12 }}>{tech.category}</span>
              <h1 className="h1" style={{ color: '#fff', maxWidth: 680, marginBottom: 12 }}>
                {tech.name}
              </h1>
              <p className="body-large" style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 620, margin: 0 }}>
                {tech.tagline}
              </p>
            </div>
            <div className="page-hero-media">
              <img src={getTechImage(tech.slug)} alt={tech.name} />
            </div>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container detail-grid">
            <div>
              <h2 className="h3" style={{ marginBottom: 16 }}>Why we build with {tech.name}</h2>
              <p className="text-muted" style={{ marginBottom: 28 }}>{tech.description}</p>
              <h3 className="h5" style={{ marginBottom: 16 }}>Ideal Use Cases</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {tech.useCases.map((u) => (
                  <div key={u} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={20} color="var(--color-brand)" />
                    <span style={{ fontWeight: 500 }}>{u}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside className="sidebar-box">
              <h3 className="h5" style={{ marginBottom: 12 }}>Connect {tech.name}</h3>
              <p className="body-small text-muted" style={{ marginBottom: 24 }}>
                Need freight engineers and Orchestration Studio workflows running across {tech.name}?
              </p>
              <Link to="/contact" className="btn-brand" style={{ width: '100%' }}>
                Discuss Your Stack <ArrowUpRight size={18} />
              </Link>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-split">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link> / <span>Technologies</span>
            </div>
            <h1 className="h1" style={{ maxWidth: 680, marginBottom: 12 }}>
              Plugged Into the Stack You Already Run
            </h1>
            <p className="body-large text-muted" style={{ maxWidth: 620, margin: 0 }}>
              Wrap, do not replace. Two-way TMS sync across McLeod, Alvys, TMW, Trimble, MercuryGate, Turvo, plus Cleo, BizTalk, webMethods, MuleSoft, voice/messaging channels, and MCP servers.
            </p>
          </div>
          <div className="page-hero-media">
            <img
              src={`${import.meta.env.BASE_URL}img/home/plat-x12-standards.svg`}
              alt="Our Technology Stack"
            />
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-3">
            {TECHNOLOGIES.map((t) => (
              <Link key={t.slug} to={`/technologies/${t.slug}`} className="surface-card">
                <span className="tag-pill" style={{ alignSelf: 'flex-start' }}>{t.category}</span>
                <h2 className="h5">{t.name}</h2>
                <p className="body-small text-muted" style={{ margin: 0, flex: 1 }}>{t.tagline}</p>
                <span className="underlined-link" style={{ alignSelf: 'flex-start', fontSize: 14 }}>
                  Explore {t.name} <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
