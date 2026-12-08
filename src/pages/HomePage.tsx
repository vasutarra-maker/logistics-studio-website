import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, FileText, Play, Plus, Minus, Star, Truck, X } from 'lucide-react';
import {
  CASE_STUDIES,
  FAQ_ITEMS,
  HOME_DESIGN_ITEMS,
  HOME_DEV_ITEMS,
  HOME_GOAL_CARDS,
  HOME_MAINTENANCE_ITEMS,
  TESTIMONIALS,
} from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { HeroAutomationCanvas } from '../components/HeroAutomationCanvas';
import './HomePage.css';

const PARTNER_LOGOS = [
  { name: 'Echo Global Logistics', src: `${import.meta.env.BASE_URL}img/partners/echo.png` },
  { name: 'J.B. Hunt', src: `${import.meta.env.BASE_URL}img/partners/jbhunt.svg` },
  { name: 'Transplace', src: `${import.meta.env.BASE_URL}img/partners/transplace.svg` },
  { name: 'Choptank Transport', src: `${import.meta.env.BASE_URL}img/partners/choptank.svg` },
  { name: 'Simple Logistics', src: `${import.meta.env.BASE_URL}img/partners/simple.svg` },
  { name: 'PGT Trucking', src: `${import.meta.env.BASE_URL}img/partners/pgt.png` },
];

export function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [pillarProgress, setPillarProgress] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const caseItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillarsWrapRef = useRef<HTMLDivElement | null>(null);

  const whatWeDoReveal = useReveal();
  const goalsReveal = useReveal();
  const designReveal = useReveal();
  const devReveal = useReveal();
  const maintReveal = useReveal();
  const casesReveal = useReveal();
  const reviewsReveal = useReveal();
  const faqReveal = useReveal();

  const currentReview = TESTIMONIALS[activeTestimonial];
  const featuredCases = CASE_STUDIES.slice(0, 4);

  useEffect(() => {
    let rafId = 0;

    const updateActiveCase = () => {
      const viewportCenter = window.innerHeight * 0.5;
      let bestIdx = 0;
      let bestDist = Infinity;

      caseItemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const dist = Math.abs(elCenter - viewportCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveCaseIndex(bestIdx);

      // Update step-connector line fill across 01 -> 02 -> 03
      if (pillarsWrapRef.current) {
        const rect = pillarsWrapRef.current.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.45;
        const total = Math.max(1, rect.height - 260);
        const passed = triggerY - (rect.top + 128);
        const pct = Math.max(0, Math.min(100, (passed / total) * 100));
        setPillarProgress(pct);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveCase);
    };

    updateActiveCase();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div>
      {/* 1. HERO + SHOWREEL */}
      <section className="home-hero">
        <HeroAutomationCanvas />
        <div className="container">
          
          <h1 className="hero-headline">
            <Link to="/services/edi-services" className="hero-underlined-word hero-line-primary">
              Automate the routine.
            </Link>
            <br />
            <Link to="/services/ai-data-science" className="hero-underlined-word hero-line-accent">
              Accelerate with AI.
            </Link>
          </h1>
          <p className="hero-subheading">
            AI and Automation, EDI integration, custom engineering for 3PLs, freight brokers and carriers.
          </p>
        </div>

        <div className="showreel-wrapper">
          <button
            type="button"
            className="showreel-btn"
            onClick={() => setShowreelOpen(true)}
            aria-label="Play Logistics Studio overview"
          >
            <svg className="showreel-ring" viewBox="0 0 140 140" aria-hidden="true">
              <defs>
                <path
                  id="showreelCirclePath"
                  d="M 70, 70 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
                />
              </defs>
              <text fill="#edad4f" fontSize="10" fontWeight="600" letterSpacing="2.8">
                <textPath href="#showreelCirclePath">
                  • LOGISTICS STUDIO • 14 YEARS OF JOURNEY •
                </textPath>
              </text>
            </svg>
            <span className="showreel-thumb-wrap">
              <img
                src={`${import.meta.env.BASE_URL}img/home/logistics-showreel.jpg`}
                alt="Logistics Studio Overview"
                width={96}
                height={96}
                decoding="async"
              />
              <span className="showreel-play-icon">
                <Play size={22} fill="currentColor" style={{ marginLeft: 2 }} />
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Showreel Video Modal */}
      {showreelOpen && (
        <div className="showreel-modal-backdrop" onClick={() => setShowreelOpen(false)}>
          <div className="showreel-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setShowreelOpen(false)}
              aria-label="Close video"
              style={{
                position: 'absolute',
                top: -16,
                right: -16,
                zIndex: 10,
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.25)',
                background: '#081c54',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
              }}
            >
              <X size={18} />
            </button>
            <video
              className="showreel-video-player"
              src={`${import.meta.env.BASE_URL}Logistics_Studio_Showreel_SFX.mp4`}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}

      {/* 2. OUR PARTNERS */}
      <section className="partners-section" aria-label="Our Partners">
        <div className="container">
          <div className="partners-header">
            <h2 className="h2">
              Our <span style={{ color: 'var(--color-secondary)' }}> Trusted Clients</span>
            </h2>
          </div>

          <div className="partners-marquee-wrap">
            <div className="partners-fade-left" />
            <div className="partners-fade-right" />
            <div className="partners-marquee-track">
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                <img
                  key={idx}
                  src={logo.src}
                  alt={logo.name}
                  className="partner-logo-img"
                  height={44}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO */}
      <section className="section-wrapper">
        <div
          ref={whatWeDoReveal.ref}
          className={`container reveal ${whatWeDoReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="editorial-row">
            <div className="editorial-left">
              <h2 className="h2">What We Do</h2>
            </div>
            <div>
              <div className="what-we-do-cards">
                <Link to="/about" className="what-we-do-card">
                  <div className="what-we-do-icon is-orange">
                    <Truck size={22} />
                  </div>
                  <h3 className="what-we-do-card-title">14 Years in Logistics Only</h3>
                  <p className="what-we-do-card-desc">
                    For 14 years, LogisticsStudio has built technology for one industry only — logistics.
                  </p>
                  <div className="what-we-do-divider" />
                  <ul className="what-we-do-list">
                    <li><Check size={15} /><span>3PLs &amp; freight forwarders</span></li>
                    <li><Check size={15} /><span>Warehouse operators</span></li>
                    <li><Check size={15} /><span>Last mile carriers</span></li>
                    <li><Check size={15} /><span>Live operations continuity</span></li>
                  </ul>
                  <span className="what-we-do-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>

                <Link to="/services" className="what-we-do-card">
                  <div className="what-we-do-icon is-blue">
                    <FileText size={22} />
                  </div>
                  <h3 className="what-we-do-card-title">400+ Domain Engineers</h3>
                  <p className="what-we-do-card-desc">
                    Our 400-engineer team knows the code and how freight moves through a business.
                  </p>
                  <div className="what-we-do-divider" />
                  <ul className="what-we-do-list">
                    <li><Check size={15} /><span>Load tender workflows</span></li>
                    <li><Check size={15} /><span>ASN &amp; shipment tracking</span></li>
                    <li><Check size={15} /><span>Freight invoice automation</span></li>
                    <li><Check size={15} /><span>Custom engineering &amp; EDI</span></li>
                  </ul>
                  <span className="what-we-do-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </div>

              <p className="text-muted" style={{ marginBottom: 0, maxWidth: 640 }}>
                Across six core service lines—EDI Services, Strategy & Development, Dedicated Teams, AI & Data Science, Legacy Migration & Modernization, and Supply Chain Sustainability—we keep live operations running while building what comes next.
              </p>
              
            </div>
          </div>
        </div>
      </section>

      {/* 3. YOU MAY NEED OUR SERVICES IF YOU WANT TO */}
      <section className="section-wrapper" style={{ paddingTop: 0 }}>
        <div
          ref={goalsReveal.ref}
          className={`container reveal ${goalsReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="editorial-row">
            <div className="editorial-left">
              <h2 className="h3" style={{ maxWidth: 340 }}>
                You may need our services if you want to:
              </h2>
            </div>
            <div className="goals-list">
              {HOME_GOAL_CARDS.map((card) => (
                <Link key={card.number} to={card.href} className="goal-row-link">
                  <span className="h6" style={{ fontWeight: 500 }}>{card.title}</span>
                  <ArrowUpRight size={20} style={{ flexShrink: 0 }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4–6. PILLARS 01, 02, 03 WITH SCROLL STEP CONNECTOR */}
      <div className="pillars-timeline-wrap" ref={pillarsWrapRef}>
        <div className="pillars-connector-container" aria-hidden="true">
          <div className="container">
            <div className="pillars-connector-rail">
              <div className="pillars-connector-track">
                <div className="pillars-connector-fill" style={{ height: `${pillarProgress}%` }} />
                <div className="pillars-connector-truck" style={{ top: `${pillarProgress}%` }}>
                  <svg width="20" height="38" viewBox="0 0 20 38" fill="none">
                    {/* Top-down Trailer */}
                    <rect x="3" y="2" width="14" height="22" rx="2.5" fill="#002ca0" />
                    <rect x="8.5" y="4" width="3" height="18" rx="1" fill="#f2652f" />
                    {/* Hitch */}
                    <rect x="7" y="24" width="6" height="2" fill="#52637e" />
                    {/* Top-down Cab */}
                    <path d="M4 26 H16 L15 34 C14.6 35.5 13.5 36 10 36 C6.5 36 5.4 35.5 5 34 L4 26 Z" fill="#081c54" />
                    {/* Windshield */}
                    <path d="M5.5 29 H14.5 L14 32.5 H6 L5.5 29 Z" fill="#1368f6" />
                    {/* Amber Headlights */}
                    <circle cx="6.2" cy="35" r="1" fill="#edad4f" />
                    <circle cx="13.8" cy="35" r="1" fill="#edad4f" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. 01 AI & AUTOMATION SOLUTIONS */}
        <section className="section-wrapper" id="ai-automation">
          <div
            ref={designReveal.ref}
            className={`container reveal ${designReveal.visible ? 'is-visible' : ''}`}
          >
            <div className="editorial-row">
              <div className="editorial-left pillar-node-anchor">
                <a
                  href="#ai-automation"
                  aria-label="Step 01 AI & Automation Solutions"
                  className={`pillar-inline-node pillars-connector-node ${pillarProgress >= 0 ? 'is-reached' : ''} ${pillarProgress < 38 ? 'is-current' : ''}`}
                >
                  <span className="pillars-connector-node-dot" />
                </a>
                <div className="editorial-sticky">
                  <span className="services-number">01</span>
                  <h2 className="h2">AI & Automation Solutions</h2>
                </div>
              </div>
              <div>
                <p className="services-intro">
                  Agents that remove manual work across Freight Operations, Finance & Back Office, Conversation & Insight, and Build & Automate.
                </p>
                <Link to="/services" className="ronas-btn">
                  <span>View More</span>
                </Link>

                <div className="services-details-list">
                  {HOME_DESIGN_ITEMS.map((item) => (
                    <Link key={item.title} to={item.href} className="service-detail-item">
                      <div className="service-detail-img">
                        <img src={item.imageLight} alt={item.title} loading="lazy" />
                      </div>
                      <div>
                        <h3 className="service-detail-title">{item.title}</h3>
                        <p className="service-detail-desc">{item.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 02 ENGINEERING & INTEGRATION SERVICES */}
        <section className="section-wrapper" id="engineering">
          <div
            ref={devReveal.ref}
            className={`container reveal ${devReveal.visible ? 'is-visible' : ''}`}
          >
            <div className="editorial-row">
              <div className="editorial-left pillar-node-anchor">
                <a
                  href="#engineering"
                  aria-label="Step 02 Engineering & Integration Services"
                  className={`pillar-inline-node pillars-connector-node ${pillarProgress >= 38 ? 'is-reached' : ''} ${pillarProgress >= 38 && pillarProgress < 80 ? 'is-current' : ''}`}
                >
                  <span className="pillars-connector-node-dot" />
                </a>
                <div className="editorial-sticky">
                  <span className="services-number">02</span>
                  <h2 className="h2">Engineering & Integration Services</h2>
                </div>
              </div>
              <div>
                <p className="services-intro">
                  Built around your systems — Enterprise TMS modules & APIs, Integration & EDI connectivity, Mobile Development, and 24/7 Technology & Support.
                </p>
                <Link to="/services/integration-edi" className="ronas-btn">
                  <span>View More</span>
                </Link>

                <div className="services-details-list">
                  {HOME_DEV_ITEMS.map((item) => (
                    <Link key={item.title} to={item.href} className="service-detail-item">
                      <div className="service-detail-img">
                        <img src={item.imageLight} alt={item.title} loading="lazy" />
                      </div>
                      <div>
                        <h3 className="service-detail-title">{item.title}</h3>
                        <p className="service-detail-desc">{item.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 03 MIGRATION & PLATFORMS */}
        <section className="section-wrapper" id="platforms">
          <div
            ref={maintReveal.ref}
            className={`container reveal ${maintReveal.visible ? 'is-visible' : ''}`}
          >
            <div className="editorial-row">
              <div className="editorial-left pillar-node-anchor">
                <a
                  href="#platforms"
                  aria-label="Step 03 Platforms"
                  className={`pillar-inline-node pillars-connector-node ${pillarProgress >= 80 ? 'is-reached is-current' : ''}`}
                >
                  <span className="pillars-connector-node-dot" />
                </a>
                <div className="editorial-sticky">
                  <span className="services-number">03</span>
                  <h2 className="h2">Platforms</h2>
                </div>
              </div>
              <div>
                <p className="services-intro">
                  We keep legacy systems running and build what replaces them side by side—so you never have to choose between operational stability and modernization.
                </p>
                <Link to="/technologies" className="ronas-btn">
                  <span>View More</span>
                </Link>

                <div className="services-details-list">
                  {HOME_MAINTENANCE_ITEMS.map((item) => (
                    <Link key={item.title} to={item.href} className="service-detail-item">
                      <div className="service-detail-img">
                        <img src={item.imageLight} alt={item.title} loading="lazy" />
                      </div>
                      <div>
                        <h3 className="service-detail-title">{item.title}</h3>
                        <p className="service-detail-desc">{item.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 7. EXPLORE OUR SOLUTIONS & EXPERTISE IN LOGISTICS */}
      <section className="section-wrapper">
        <div
          ref={casesReveal.ref}
          className={`container reveal ${casesReveal.visible ? 'is-visible' : ''}`}
        >
          <div style={{ maxWidth: 820 }}>
            <h2 className="h2" style={{ marginBottom: 12 }}>
              Explore Our EDI Capabilities and Logistics Engineering Solutions
            </h2>
            <p className="body-large text-muted" style={{ margin: 0, maxWidth: 680 }}>
              From onboarding 40 to 400+ trading partners to migrating off legacy BizTalk and Cleo environments without disrupting live shipments.
            </p>
          </div>

          <div className="cases-split-layout">
            <div className="cases-scroll-list">
              {featuredCases.map((c, idx) => (
                <div
                  key={c.slug}
                  ref={(el) => {
                    caseItemRefs.current[idx] = el;
                  }}
                  data-case-index={idx}
                  className={`case-scroll-item ${activeCaseIndex === idx ? 'is-active' : ''}`}
                >
                  <div className="case-mobile-img">
                    <img src={c.imageLight} alt={c.client} loading="lazy" />
                  </div>
                  <span className="case-scroll-client">{c.client}</span>
                  <h3 className="case-scroll-title">{c.title}</h3>
                  <div className="case-scroll-tags">
                    {c.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div>
                    <Link to={`/cases/${c.slug}`} className="ronas-btn">
                      <span>View More</span>
                    </Link>
                  </div>
                  <span className="case-scroll-dot" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="cases-sticky-media">
              {featuredCases.map((c, idx) => (
                <img
                  key={c.slug}
                  src={c.imageLight}
                  alt={c.client}
                  className={`cases-sticky-img ${activeCaseIndex === idx ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. WHY LOGISTICS STUDIO */}
      <section className="section-wrapper">
        <div
          ref={reviewsReveal.ref}
          className={`container reveal ${reviewsReveal.visible ? 'is-visible' : ''}`}
        >
          <h2 className="h3" style={{ maxWidth: 680 }}>
            Why 3PLs, freight forwarders, and warehouse operators choose LogisticsStudio:
          </h2>

          <div className="testimonials-grid">
            <div className="testimonial-authors">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`testimonial-author-btn ${idx === activeTestimonial ? 'is-active' : ''}`}
                >
                  <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{item.name}</div>
                    <div className="body-small text-muted">{item.company}</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="testimonial-quote-card">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 18 }}>
                <span>{currentReview.rating}</span>
                <div style={{ display: 'flex', gap: 3, color: 'var(--color-secondary)' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
              </div>

              <blockquote style={{ margin: 0, fontSize: 'clamp(20px, 2.2vw, 26px)', lineHeight: 1.45, fontWeight: 500 }}>
                “{currentReview.quote}”
              </blockquote>

              <div>
                <div style={{ fontWeight: 600 }}>{currentReview.name}</div>
                <div className="body-small text-muted">{currentReview.company}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section-wrapper">
        <div
          ref={faqReveal.ref}
          className={`container reveal ${faqReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="editorial-row">
            <div className="editorial-left">
              <h2 className="h2">FAQ</h2>
            </div>
            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      {isOpen ? <Minus size={20} style={{ flexShrink: 0 }} /> : <Plus size={20} style={{ flexShrink: 0 }} />}
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
