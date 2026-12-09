import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Compass, FileText, Flag, Layers, Play, Plus, Minus, ShieldCheck, Star, Truck, X, Zap } from 'lucide-react';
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
import logisticsFinalVideo from '../assets/Logistics_Studio final version.mp4';
import './HomePage.css';

const PARTNER_LOGOS = [
  { name: 'Echo Global Logistics', src: `${import.meta.env.BASE_URL}img/partners/echo.png` },
  { name: 'J.B. Hunt', src: `${import.meta.env.BASE_URL}img/partners/jbhunt.svg` },
  { name: 'Transplace', src: `${import.meta.env.BASE_URL}img/partners/transplace.svg` },
  { name: 'Choptank Transport', src: `${import.meta.env.BASE_URL}img/partners/choptank.svg` },
  { name: 'Simple Logistics', src: `${import.meta.env.BASE_URL}img/partners/simple.svg` },
  { name: 'PGT Trucking', src: `${import.meta.env.BASE_URL}img/partners/pgt.png` },
];

const HOW_WE_WORK_STEPS = [
  {
    code: 'STEP 01 / 05',
    label: 'CONNECT',
    title: 'Connect your systems',
    desc: 'TMS, inboxes, phones and portals connect once onto one shared freight model. Nothing to migrate.',
    metric: 'No migration',
    metricNote: 'your TMS stays source of truth',
    icon: Compass,
    highlights: [
      { title: 'TMS, ERP, EDI & Portals', sub: 'McLeod, Alvys, TMW, Trimble, MercuryGate & Turvo', icon: Layers },
      { title: 'Email, Voice & Messaging', sub: 'Outlook, Gmail, your phone numbers, SMS & Teams', icon: ShieldCheck },
    ],
  },
  {
    code: 'STEP 02 / 05',
    label: 'PICK UP WORK',
    title: 'Logistics Studio picks up the work',
    desc: 'Every email, call or status change starts the right workflow—like Run R-20931 triggered when a rate confirmation hits dispatch.',
    metric: '09:00:04',
    metricNote: 'Document Reader extracts 31 fields',
    icon: FileText,
    highlights: [
      { title: 'Event & scheduled triggers', sub: 'load.created, inbox PDFs, calls & portal sweeps', icon: ShieldCheck },
      { title: 'Context Vault applied', sub: 'Contracts, account rules & past load outcomes', icon: Layers },
    ],
  },
  {
    code: 'STEP 03 / 05',
    label: 'AGENTS MOVE',
    title: 'Agents move the freight',
    desc: 'Specialised agents validate TMS fields, price tenders, rank compliant carriers, run Voice Assistant calls, and schedule dock slots.',
    metric: '4 min 12 s',
    metricNote: 'Load L-48291 booked · 0 fields retyped',
    icon: Zap,
    highlights: [
      { title: 'Eleven specialised agents', sub: 'Intake, pricing, execution, voice & custom portals', icon: Truck },
      { title: 'Telematics-first tracking', sub: 'ELD/GPS pings & HOS-aware predictive ETAs', icon: Zap },
    ],
  },
  {
    code: 'STEP 04 / 05',
    label: 'APPROVE',
    title: 'Your team approves key calls',
    desc: 'Guardrail Engine enforces margin floors and spend limits. Below-floor deals pause automatically until a named approver signs off.',
    metric: '41 seconds',
    metricNote: 'escalated, approved & synced to TMS',
    icon: ShieldCheck,
    highlights: [
      { title: 'Rules before autonomy', sub: 'Scoped company-wide, per customer or per site', icon: Layers },
      { title: 'Tagged safe writes', sub: 'Retries never duplicate TMS loads or invoices', icon: ShieldCheck },
    ],
  },
  {
    code: 'STEP 05 / 05',
    label: 'OBSERVE',
    title: 'Autonomous never means opaque',
    desc: 'Every run, reasoning trace, voice recording, lifecycle transition (Load 9991), and TMS write-back is recorded cleanly.',
    metric: '100% traced',
    metricNote: 'full audit log across all domains',
    icon: Flag,
    highlights: [
      { title: 'Execution & trace history', sub: 'Step-by-step reasoning behind every agent action', icon: Check },
      { title: 'ISO / SSO & tenant isolation', sub: 'Role-based access & run-in-your-cloud option', icon: Flag },
    ],
  },
];

function getRevealTranslateY(el: HTMLElement) {
  const revealParent = el.closest('.reveal');
  if (!revealParent) return 0;
  const t = getComputedStyle(revealParent).transform;
  if (!t || t === 'none') return 0;
  return new DOMMatrix(t).m42;
}

export function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [activeWorkStep, setActiveWorkStep] = useState(0);
  const [pillarProgress, setPillarProgress] = useState(0);
  const [connectorGeom, setConnectorGeom] = useState({
    pathD: '',
    totalLen: 0,
    nodePcts: [0, 0.4, 0.8] as [number, number, number],
    truckX: 0,
    truckY: 0,
    truckAngle: 0,
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const caseItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillarsWrapRef = useRef<HTMLDivElement | null>(null);
  const connectorContainerRef = useRef<HTMLDivElement | null>(null);
  const node1Ref = useRef<HTMLAnchorElement | null>(null);
  const node2Ref = useRef<HTMLAnchorElement | null>(null);
  const node3Ref = useRef<HTMLAnchorElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const whatWeDoReveal = useReveal();
  const goalsReveal = useReveal();
  const designReveal = useReveal();
  const devReveal = useReveal();
  const maintReveal = useReveal();
  const casesReveal = useReveal();
  const howWorkReveal = useReveal();
  const reviewsReveal = useReveal();
  const faqReveal = useReveal();

  const currentReview = TESTIMONIALS[activeTestimonial];
  const currentWorkStep = HOW_WE_WORK_STEPS[activeWorkStep];
  const featuredCases = CASE_STUDIES.slice(0, 4);

  useEffect(() => {
    let rafId = 0;

    const measureConnector = () => {
      const container = connectorContainerRef.current;
      const n1 = node1Ref.current;
      const n2 = node2Ref.current;
      const n3 = node3Ref.current;
      if (!container || !n1 || !n2 || !n3) return;

      const cRect = container.getBoundingClientRect();
      if (cRect.width === 0 || cRect.height === 0) return;

      const center = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left - cRect.left + r.width / 2,
          y: r.top - cRect.top + r.height / 2 - getRevealTranslateY(el),
        };
      };

      const p1 = center(n1);
      const p2 = center(n2);
      const p3 = center(n3);
      const yEnd = Math.max(p3.y + 100, cRect.height - 36);

      const dx12 = p2.x - p1.x;
      const dir12 = dx12 >= 0 ? 1 : -1;
      const r12 = Math.min(20, Math.abs(dx12) / 3);
      const mid1Y = Math.max(p1.y + r12 + 8, p2.y - 28);

      const dx23 = p3.x - p2.x;
      const dir23 = dx23 >= 0 ? 1 : -1;
      const r23 = Math.min(20, Math.abs(dx23) / 3);
      const mid2Y = Math.max(p2.y + r23 + 8, p3.y - 28);

      const pathD = [
        `M ${p1.x} ${p1.y}`,
        `L ${p1.x} ${mid1Y - r12}`,
        `Q ${p1.x} ${mid1Y} ${p1.x + dir12 * r12} ${mid1Y}`,
        `L ${p2.x - dir12 * r12} ${mid1Y}`,
        `Q ${p2.x} ${mid1Y} ${p2.x} ${mid1Y + r12}`,
        `L ${p2.x} ${mid2Y - r23}`,
        `Q ${p2.x} ${mid2Y} ${p2.x + dir23 * r23} ${mid2Y}`,
        `L ${p3.x - dir23 * r23} ${mid2Y}`,
        `Q ${p3.x} ${mid2Y} ${p3.x} ${mid2Y + r23}`,
        `L ${p3.x} ${yEnd}`,
      ].join(' ');

      setConnectorGeom((prev) => ({ ...prev, pathD }));
    };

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
        const total = Math.max(1, rect.height - 140);
        const passed = triggerY - (rect.top + 36);
        const pct = Math.max(0, Math.min(100, (passed / total) * 100));
        setPillarProgress(pct);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveCase);
    };

    const onResize = () => {
      measureConnector();
      onScroll();
    };

    measureConnector();
    updateActiveCase();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const ro = new ResizeObserver(() => {
      measureConnector();
    });
    if (pillarsWrapRef.current) {
      ro.observe(pillarsWrapRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    const container = connectorContainerRef.current;
    const n2 = node2Ref.current;
    const n3 = node3Ref.current;
    if (!pathEl || !connectorGeom.pathD) return;

    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    const currentLen = (pillarProgress / 100) * totalLen;
    const pt = pathEl.getPointAtLength(currentLen);
    const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, currentLen + 2));
    const ptBehind = pathEl.getPointAtLength(Math.max(0, currentLen - 2));
    const dx = ptAhead.x - ptBehind.x;
    const dy = ptAhead.y - ptBehind.y;
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI - 90;

    let pct2 = 0.4;
    let pct3 = 0.8;
    if (container && n2 && n3) {
      const cRect = container.getBoundingClientRect();
      const y2 = n2.getBoundingClientRect().top - cRect.top + n2.getBoundingClientRect().height / 2 - getRevealTranslateY(n2);
      const y3 = n3.getBoundingClientRect().top - cRect.top + n3.getBoundingClientRect().height / 2 - getRevealTranslateY(n3);
      const x2 = n2.getBoundingClientRect().left - cRect.left + n2.getBoundingClientRect().width / 2;
      const x3 = n3.getBoundingClientRect().left - cRect.left + n3.getBoundingClientRect().width / 2;

      const findClosestPct = (tx: number, ty: number) => {
        let bestD = Infinity;
        let bestL = 0;
        for (let l = 0; l <= totalLen; l += 8) {
          const p = pathEl.getPointAtLength(l);
          const d = (p.x - tx) * (p.x - tx) + (p.y - ty) * (p.y - ty);
          if (d < bestD) {
            bestD = d;
            bestL = l;
          }
        }
        return bestL / totalLen;
      };
      pct2 = findClosestPct(x2, y2);
      pct3 = findClosestPct(x3, y3);
    }

    setConnectorGeom((prev) => ({
      ...prev,
      totalLen,
      nodePcts: [0, pct2, pct3],
      truckX: pt.x,
      truckY: pt.y,
      truckAngle: angle,
    }));
  }, [connectorGeom.pathD, pillarProgress]);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = heroEl.getBoundingClientRect();
    let targetX = rect.width * 0.72;
    let targetY = rect.height * 0.5;
    let curX = targetX;
    let curY = targetY;
    let targetOpacity = 0;
    let curOpacity = 0;
    let rafId = 0;

    const applyVars = () => {
      heroEl.style.setProperty('--spot-x', `${curX.toFixed(1)}px`);
      heroEl.style.setProperty('--spot-y', `${curY.toFixed(1)}px`);
      heroEl.style.setProperty('--spot-opacity', curOpacity.toFixed(3));
    };

    const tick = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      curOpacity += (targetOpacity - curOpacity) * 0.14;
      applyVars();

      const settled =
        Math.abs(targetX - curX) < 0.25 &&
        Math.abs(targetY - curY) < 0.25 &&
        Math.abs(targetOpacity - curOpacity) < 0.005;
      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const r = heroEl.getBoundingClientRect();
      targetX = e.clientX - r.left;
      targetY = e.clientY - r.top;
      targetOpacity = 1;
      if (prefersReducedMotion) {
        curX = targetX;
        curY = targetY;
        curOpacity = 1;
        applyVars();
      } else {
        scheduleTick();
      }
    };

    const onPointerLeave = () => {
      targetOpacity = 0;
      if (prefersReducedMotion) {
        curOpacity = 0;
        applyVars();
      } else {
        scheduleTick();
      }
    };

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div>
      {/* 1. HERO + SHOWREEL */}
      <section className="home-hero" ref={heroRef}>
        <HeroAutomationCanvas />
        <div className="hero-spotlight" aria-hidden="true" />
        <div className="container">
          
          <h1 className="hero-headline">
            <Link to="/services/agentic-ai-solutions" className="hero-underlined-word hero-line-primary">
              Freight, orchestrated.
            </Link>
            <br />
            <Link to="/services/integration-edi" className="hero-underlined-word hero-line-accent">
              From partner to payment.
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
                  • LOGISTICS STUDIO • ORCHESTRATION STUDIO •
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
            <div
              aria-label="Logistics Studio"
              style={{
                position: 'absolute',
                top: -16,
                left: -16,
                zIndex: 10,
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.25)',
                background: '#081c54',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 34 34" fill="none" aria-hidden="true">
                <path d="M2 2H32V32H20V14H2V2Z" fill="#1368f6" />
                <rect x="2" y="18" width="14" height="14" fill="#f2652f" />
              </svg>
            </div>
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
              src={logisticsFinalVideo}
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
            <h2 className="h2 partners-heading">
              Trusted by the world’s leading enterprises for whom logistics is{' '}
              <span style={{ color: 'var(--color-secondary)' }}>mission critical</span>
            </h2>
          </div>

          <div className="partners-marquee-wrap">
            <div className="partners-fade-left" />
            <div className="partners-fade-right" />
            <div className="partners-marquee-track">
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                <div key={idx} className="partner-logo-slot">
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="partner-logo-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE PROBLEM */}
      <section className="section-wrapper" style={{ paddingTop: 28 }}>
        <div
          ref={goalsReveal.ref}
          className={`container reveal ${goalsReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="editorial-row">
            <div className="editorial-left">
              <h2 className="h3" style={{ maxWidth: 360 }}>
                Logistics Teams Are Buried in Manual Work
              </h2>
              <p className="text-muted" style={{ maxWidth: 340, margin: '10px 0 0', fontSize: 15 }}>
                Most of the day goes to moving information between people and systems, not moving freight.
              </p>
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

      {/* 4. HOW IT WORKS (3-TO-5 STEP ORCHESTRATION) */}
      <section className="how-work-band" aria-label="How It Works">
        <div
          ref={howWorkReveal.ref}
          className={`container reveal ${howWorkReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="how-work-header">
            <span className="how-work-eyebrow">HOW IT WORKS · A RUN, END TO END</span>
            <h2 className="h2 how-work-title">
              From Inbox to Invoice, Hands Off.
            </h2>
            <p className="how-work-subtitle">
              Three steps to put routine freight work on autopilot—with Orchestration Studio running Run R-20931 &amp; Guardrail Engine keeping people in the loop.
            </p>
          </div>

          <div className="how-work-stepper" role="tablist" aria-label="Orchestration Lifecycle">
            <div className="how-work-track" aria-hidden="true">
              <div
                className="how-work-track-fill"
                style={{ width: `${(activeWorkStep / (HOW_WE_WORK_STEPS.length - 1)) * 100}%` }}
              />
            </div>

            {HOW_WE_WORK_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeWorkStep;
              const isReached = idx <= activeWorkStep;
              return (
                <button
                  key={step.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveWorkStep(idx)}
                  className={`how-work-step-btn ${isReached ? 'is-reached' : ''} ${isActive ? 'is-active' : ''}`}
                >
                  <span className="how-work-step-node">
                    {isActive ? <Icon size={15} /> : <span className="how-work-step-dot" />}
                  </span>
                  <span className="how-work-step-label">{step.label}</span>
                </button>
              );
            })}
          </div>

          <div className="how-work-detail-grid" role="tabpanel">
            <div className="how-work-detail-left">
              <span className="how-work-step-code">{currentWorkStep.code}</span>
              <h3 className="how-work-step-heading">{currentWorkStep.title}</h3>
              <p className="how-work-step-desc">{currentWorkStep.desc}</p>
              <div className="how-work-metric-row">
                <span className="how-work-metric-val">{currentWorkStep.metric}</span>
                <span className="how-work-metric-note">{currentWorkStep.metricNote}</span>
              </div>
            </div>

            <div className="how-work-cards-panel">
              {currentWorkStep.highlights.map((item) => {
                const HighlightIcon = item.icon;
                return (
                  <div key={item.title} className="how-work-highlight-card">
                    <div className="how-work-highlight-left">
                      <span className="how-work-highlight-icon">
                        <HighlightIcon size={16} />
                      </span>
                      <div>
                        <div className="how-work-highlight-title">{item.title}</div>
                        <div className="how-work-highlight-sub">{item.sub}</div>
                      </div>
                    </div>
                    <Check size={16} className="how-work-highlight-check" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ORCHESTRATION, VOICE & 24/7 COVERAGE */}
      <section className="section-wrapper">
        <div
          ref={whatWeDoReveal.ref}
          className={`container reveal ${whatWeDoReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="editorial-row">
            <div className="editorial-left">
              <h2 className="h2">Orchestration &amp; Voice</h2>
            </div>
            <div>
              <div className="what-we-do-cards">
                <Link to="/services/agentic-ai-solutions" className="what-we-do-card">
                  <div className="what-we-do-icon is-orange">
                    <Truck size={22} />
                  </div>
                  <h3 className="what-we-do-card-title">A Rate Con Arrives. Nobody Touches It.</h3>
                  <p className="what-we-do-card-desc">
                    Run R-20931 takes Load L-48291 from a dispatch inbox PDF to TMS sync with a single approval.
                  </p>
                  <div className="what-we-do-divider" />
                  <ul className="what-we-do-list">
                    <li><Check size={15} /><span>31 fields extracted cleanly</span></li>
                    <li><Check size={15} /><span>0 fields retyped into TMS</span></li>
                    <li><Check size={15} /><span>Guardrail margin human sign-off</span></li>
                    <li><Check size={15} /><span>Booked in 4 min 12 s total</span></li>
                  </ul>
                  <span className="what-we-do-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>

                <Link to="/services/voice-agents" className="what-we-do-card">
                  <div className="what-we-do-icon is-blue">
                    <FileText size={22} />
                  </div>
                  <h3 className="what-we-do-card-title">Freight Never Sleeps. Voice &amp; 24/7 Ops.</h3>
                  <p className="what-we-do-card-desc">
                    The 2 AM check call, Saturday rate con, and dock delay handled automatically as freight moves.
                  </p>
                  <div className="what-we-do-divider" />
                  <ul className="what-we-do-list">
                    <li><Check size={15} /><span>Natural carrier &amp; driver calls</span></li>
                    <li><Check size={15} /><span>Many carrier calls in parallel</span></li>
                    <li><Check size={15} /><span>Warm hand-off guardrails</span></li>
                    <li><Check size={15} /><span>Transcripts synced to your TMS</span></li>
                  </ul>
                  <span className="what-we-do-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </div>

              <p className="text-muted" style={{ marginBottom: 0, maxWidth: 640 }}>
                Logistics Studio orchestrates every workflow from emails, calls, webhooks, and schedules—while Trust &amp; Security isolates data, enforces SSO, and records every trace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4–6. PILLARS 01, 02, 03 WITH SCROLL STEP CONNECTOR */}
      <div className="pillars-timeline-wrap" ref={pillarsWrapRef}>
        <div className="pillars-connector-container" aria-hidden="true">
          <div className="container" ref={connectorContainerRef}>
            <div className="pillars-connector-rail">
              {connectorGeom.pathD && (
                <svg className="pillars-connector-svg">
                  <defs>
                    <mask id="pillarProgressMask" maskUnits="userSpaceOnUse">
                      <path
                        d={connectorGeom.pathD}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={connectorGeom.totalLen || undefined}
                        strokeDashoffset={
                          connectorGeom.totalLen
                            ? connectorGeom.totalLen * (1 - pillarProgress / 100)
                            : undefined
                        }
                      />
                    </mask>
                  </defs>
                  <path
                    d={connectorGeom.pathD}
                    fill="none"
                    stroke="rgba(0, 0, 0, 0.28)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="10 8"
                  />
                  <path
                    ref={pathRef}
                    d={connectorGeom.pathD}
                    fill="none"
                    stroke="#000000"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="10 8"
                    mask="url(#pillarProgressMask)"
                  />
                </svg>
              )}
              {connectorGeom.totalLen > 0 && (
                <div
                  className="pillars-connector-truck"
                  style={{
                    left: `${connectorGeom.truckX}px`,
                    top: `${connectorGeom.truckY}px`,
                    transform: `translate(-50%, -50%) rotate(${connectorGeom.truckAngle}deg)`,
                  }}
                >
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
              )}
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
                  ref={node1Ref}
                  href="#ai-automation"
                  aria-label="Step 01 AI & Automation Solutions"
                  className={`pillar-inline-node pillars-connector-node ${pillarProgress / 100 >= connectorGeom.nodePcts[0] ? 'is-reached' : ''} ${pillarProgress / 100 < connectorGeom.nodePcts[1] ? 'is-current' : ''}`}
                >
                  <span className="pillars-connector-node-dot" />
                </a>
                <div className="editorial-sticky">
                  <span className="services-number">01</span>
                  <h2 className="h2">The Agent Fleet</h2>
                </div>
              </div>
              <div>
                <p className="services-intro">
                  Eleven specialized agents across intake &amp; documents, coverage &amp; pricing, execution &amp; visibility, voice &amp; messaging channels, and custom extensions—all running on one freight model.
                </p>
                <Link to="/services" className="ronas-btn">
                  <span>View More</span>
                </Link>

                <div className="services-details-list">
                  {HOME_DESIGN_ITEMS.map((item) => (
                    <Link key={item.title} to={item.href} className="service-detail-item">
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
            <div className="editorial-row editorial-row--reverse">
              <div className="editorial-left pillar-node-anchor">
                <a
                  ref={node2Ref}
                  href="#engineering"
                  aria-label="Step 02 Engineering & Integration Services"
                  className={`pillar-inline-node pillars-connector-node ${pillarProgress / 100 >= connectorGeom.nodePcts[1] ? 'is-reached' : ''} ${pillarProgress / 100 >= connectorGeom.nodePcts[1] && pillarProgress / 100 < connectorGeom.nodePcts[2] ? 'is-current' : ''}`}
                >
                  <span className="pillars-connector-node-dot" />
                </a>
                <div className="editorial-sticky">
                  <span className="services-number">02</span>
                  <h2 className="h2">Engineering Services &amp; Domain Model</h2>
                </div>
              </div>
              <div>
                <p className="services-intro">
                  Beyond the agents, our 400+ engineers build custom TMS software (Enterprise Services), run X12 &amp; EDIFACT EDI programmes, and connect core systems into one flow of data—grounded on our live Load 9991 domain model.
                </p>
                <Link to="/services/integration-edi" className="ronas-btn">
                  <span>View More</span>
                </Link>

                <div className="services-details-list">
                  {HOME_DEV_ITEMS.map((item) => (
                    <Link key={item.title} to={item.href} className="service-detail-item">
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
                  ref={node3Ref}
                  href="#platforms"
                  aria-label="Step 03 Platforms"
                  className={`pillar-inline-node pillars-connector-node ${pillarProgress / 100 >= connectorGeom.nodePcts[2] ? 'is-reached is-current' : ''}`}
                >
                  <span className="pillars-connector-node-dot" />
                </a>
                <div className="editorial-sticky">
                  <span className="services-number">03</span>
                  <h2 className="h2">Plugged Into Your Stack</h2>
                </div>
              </div>
              <div>
                <p className="services-intro">
                  No rip and replace. Logistics Studio works two-way through your TMS, ERP, EDI, email, phones, and cloud storage, and reaches anything else through external APIs and Model Context Protocol (MCP) tools.
                </p>
                <Link to="/technologies" className="ronas-btn">
                  <span>View More</span>
                </Link>

                <div className="services-details-list">
                  {HOME_MAINTENANCE_ITEMS.map((item) => (
                    <Link key={item.title} to={item.href} className="service-detail-item">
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
              Built on a Real Freight Model &amp; Live Outcomes
            </h2>
            <p className="body-large text-muted" style={{ margin: 0, maxWidth: 680 }}>
              From completing a US 3PL TIE Kinetix-to-Cleo migration a month early and replacing 15 fragile point-to-point links to executing Run R-20931 and 312-BOL matching with zero fields retyped.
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

      {/* 8. SOLUTIONS FOR EVERY SEAT IN FREIGHT */}
      <section className="section-wrapper" style={{ background: 'var(--color-surface)' }}>
        <div
          ref={reviewsReveal.ref}
          className={`container reveal ${reviewsReveal.visible ? 'is-visible' : ''}`}
        >
          <h2 className="h3 testimonials-heading">
            Solutions for every seat in freight — whether you broker, haul, ship or store:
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
                <div style={{ fontWeight: 600 }}>{currentReview.title}</div>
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
