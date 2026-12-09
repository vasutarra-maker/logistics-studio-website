import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { ALL_SERVICES, type ServiceItem } from '../data/siteData';
import './SubPages.css';

const SERVICE_SLUG_IMAGE: Record<string, string> = {
  'enterprise-solutions': 'img/home/eng-enterprise-solutions.svg',
  'integration-edi': 'img/home/eng-integration-edi.svg',
  'mobile-development': 'img/home/eng-mobile-dev.svg',
  'technology-support': 'img/home/eng-tech-support.svg',
};

const SERVICE_CAT_IMAGE: Record<ServiceItem['category'], string> = {
  'Freight Operations': 'img/home/ai-freight-ops.svg',
  'Finance & Back Office': 'img/home/ai-finance-backoffice.svg',
  'Conversation & Insight': 'img/home/ai-conversation-insight.svg',
  'Build & Automate': 'img/home/ai-build-automate.svg',
  'Engineering & Integration': 'img/home/eng-integration-edi.svg',
};

function getServiceImage(service: ServiceItem): string {
  const rel = SERVICE_SLUG_IMAGE[service.slug] || SERVICE_CAT_IMAGE[service.category];
  return `${import.meta.env.BASE_URL}${rel}`;
}

export function ServicesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (slug) {
    const matched = ALL_SERVICES.find((s) => s.slug === slug) || ALL_SERVICES[0];

    return (
      <div>
        <section className="page-hero-band">
          <div className="container page-hero-split">
            <div>
              <div className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/services">Services</Link> / <span>{matched.title}</span>
              </div>
              <span className="tag-pill" style={{ marginBottom: 12 }}>{matched.category}</span>
              <h1 className="h1" style={{ color: '#fff', maxWidth: 680, marginBottom: 12 }}>
                {matched.title}
              </h1>
              <p className="body-large" style={{ color: 'rgba(255,255,255,0.78)', maxWidth: 640, margin: 0 }}>
                {matched.description}
              </p>
            </div>
            <div className="page-hero-media">
              <img src={getServiceImage(matched)} alt={matched.title} />
            </div>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container detail-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div>
                <h2 className="h4" style={{ marginBottom: 10 }}>Who it’s for</h2>
                <p className="text-muted" style={{ margin: 0 }}>{matched.whoItsFor}</p>
              </div>

              <div>
                <h2 className="h4" style={{ marginBottom: 14 }}>How we deliver it</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {matched.howWeDeliver.map((d) => (
                    <div key={d} className="surface-card" style={{ flexDirection: 'row', alignItems: 'center', padding: 18 }}>
                      <CheckCircle2 size={20} color="var(--color-brand)" style={{ flexShrink: 0 }} />
                      <span style={{ fontWeight: 500, fontSize: 16 }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="h4" style={{ marginBottom: 10 }}>Why it matters</h2>
                <p className="text-muted" style={{ margin: 0 }}>{matched.whyItMatters}</p>
              </div>
            </div>

            <aside className="sidebar-box">
              <h3 className="h5" style={{ marginBottom: 20 }}>Engagement Snapshot</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Clock size={20} color="var(--color-brand)" />
                  <div>
                    <div className="body-small text-muted">Typical timeline</div>
                    <div style={{ fontWeight: 600 }}>{matched.timeline}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Layers size={20} color="var(--color-secondary)" />
                  <div>
                    <div className="body-small text-muted">Engagement model</div>
                    <div style={{ fontWeight: 600 }}>{matched.startingPrice}</div>
                  </div>
                </div>
              </div>
              <Link to="/contact" className="btn-brand" style={{ width: '100%' }}>
                Discuss This Service <ArrowUpRight size={18} />
              </Link>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  const categories = [
    'All',
    'Freight Operations',
    'Finance & Back Office',
    'Conversation & Insight',
    'Build & Automate',
    'Engineering & Integration',
  ];
  const filtered = selectedCategory === 'All' ? ALL_SERVICES : ALL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div>
      <section className="page-hero">
        <div className="container page-hero-split">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link> / <span>Services</span>
            </div>
            <h1 className="h1" style={{ maxWidth: 680, marginBottom: 12 }}>
              11 Freight AI Agents &amp; Engineering Services
            </h1>
            <p className="body-large text-muted" style={{ maxWidth: 620, margin: 0 }}>
              Autonomous agents across intake, pricing, execution, and channels—paired with Enterprise, EDI, and Integration Services from people who speak freight.
            </p>
          </div>
          <div className="page-hero-media">
            <img
              src={`${import.meta.env.BASE_URL}img/home/eng-integration-edi.svg`}
              alt="Logistics Studio Services & EDI Capabilities"
            />
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="cards-grid-3">
            {filtered.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="surface-card">
                <span className="tag-pill" style={{ alignSelf: 'flex-start' }}>{s.category}</span>
                <h2 className="h5">{s.title}</h2>
                <p className="text-muted body-small" style={{ margin: 0, flex: 1 }}>{s.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid rgba(3,3,15,0.08)' }}>
                  <span className="body-small" style={{ fontWeight: 600 }}>{s.startingPrice}</span>
                  <span className="underlined-link" style={{ fontSize: 14 }}>
                    Details <ArrowUpRight size={15} />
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
