import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { EDI_DOCUMENTS_TABLE, EXPERTISE_AREAS } from '../data/siteData';
import './SubPages.css';

const EXPERTISE_IMAGE_MAP: Record<string, string> = {
  '3pls-freight-forwarders': 'img/home/case-edi-services.svg',
  'warehouse-operators': 'img/home/case-wms-tms-integration.jpg',
  'truckload-ltl-carriers': 'img/home/ai-freight-ops.svg',
  'retail-supply-chain': 'img/home/plat-x12-standards.svg',
};

function getExpertiseImage(slug: string): string {
  return `${import.meta.env.BASE_URL}${EXPERTISE_IMAGE_MAP[slug] || 'img/home/plat-x12-standards.svg'}`;
}

export function ExpertisePage() {
  const { slug } = useParams<{ slug?: string }>();

  if (slug) {
    const area = EXPERTISE_AREAS.find((a) => a.slug === slug) || EXPERTISE_AREAS[0];
    return (
      <div>
        <section className="page-hero-band">
          <div className="container page-hero-split">
            <div>
              <div className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/expertise">Logistics Expertise</Link> / <span>{area.name}</span>
              </div>
              <span className="tag-pill" style={{ marginBottom: 12 }}>{area.stats}</span>
              <h1 className="h1" style={{ color: '#fff', maxWidth: 680, marginBottom: 12 }}>
                {area.name}
              </h1>
              <p className="body-large" style={{ color: 'rgba(255,255,255,0.78)', maxWidth: 620, margin: 0 }}>
                {area.tagline}
              </p>
            </div>
            <div className="page-hero-media">
              <img src={getExpertiseImage(area.slug)} alt={area.name} />
            </div>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container detail-grid">
            <div>
              <h2 className="h3" style={{ marginBottom: 16 }}>Domain Experience</h2>
              <p className="text-muted" style={{ marginBottom: 28 }}>{area.description}</p>
              <h3 className="h5" style={{ marginBottom: 16 }}>Capabilities</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {area.solutions.map((s) => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={20} color="var(--color-brand)" />
                    <span style={{ fontWeight: 500 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside className="sidebar-box">
              <h3 className="h5" style={{ marginBottom: 12 }}>Talk to Logistics Specialists</h3>
              <p className="body-small text-muted" style={{ marginBottom: 24 }}>
                Work with engineers who understand {area.name.toLowerCase()} workflows from sprint one.
              </p>
              <Link to="/contact" className="btn-brand" style={{ width: '100%' }}>
                Get in Touch <ArrowUpRight size={18} />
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
              <Link to="/">Home</Link> / <span>Standards & Logistics Focus</span>
            </div>
            <h1 className="h1" style={{ maxWidth: 680, marginBottom: 12 }}>
              Solutions for Every Seat in Freight &amp; EDI Standards
            </h1>
            <p className="body-large text-muted" style={{ maxWidth: 620, margin: 0 }}>
              Whether you broker, haul truckload or LTL, ship freight, or operate warehouses and 3PLs—one shared freight model absorbs the routine work.
            </p>
          </div>
          <div className="page-hero-media">
            <img
              src={`${import.meta.env.BASE_URL}img/home/plat-x12-standards.svg`}
              alt="Logistics Focus & X12 Standards"
            />
          </div>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container">
          <div className="cards-grid-2" style={{ marginBottom: 32 }}>
            {EXPERTISE_AREAS.map((area) => (
              <Link key={area.slug} to={`/expertise/${area.slug}`} className="surface-card">
                <span className="tag-pill" style={{ alignSelf: 'flex-start' }}>{area.stats}</span>
                <h2 className="h4">{area.name}</h2>
                <p className="text-muted" style={{ margin: 0, flex: 1 }}>{area.description}</p>
                <span className="underlined-link" style={{ alignSelf: 'flex-start', fontSize: 14 }}>
                  Explore {area.name} <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>

          <h2 className="h3" style={{ marginBottom: 16 }}>Standards, Transactions &amp; Platforms We Handle</h2>
          <div style={{ overflowX: 'auto', border: '1px solid rgba(3,3,15,0.1)', borderRadius: 'var(--radius-md)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--color-band)', color: '#fff' }}>
                  <th style={{ padding: '16px 20px', fontWeight: 600 }}>Area</th>
                  <th style={{ padding: '16px 20px', fontWeight: 600 }}>Documents</th>
                </tr>
              </thead>
              <tbody>
                {EDI_DOCUMENTS_TABLE.map((row) => (
                  <tr key={row.area} style={{ borderTop: '1px solid rgba(3,3,15,0.08)' }}>
                    <td style={{ padding: '16px 20px', fontWeight: 600, whiteSpace: 'nowrap' }}>{row.area}</td>
                    <td style={{ padding: '16px 20px', color: 'var(--color-muted)' }}>{row.docs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
