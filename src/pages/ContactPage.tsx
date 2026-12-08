import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Monitor, PhoneCall } from 'lucide-react';
import './SubPages.css';

const SERVICES_OPTS = [
  'EDI Services',
  'Trading Partner Onboarding',
  'Strategy & Development',
  'Dedicated Teams',
  'AI & Data Science',
  'Legacy Migration',
];
const BUDGET_OPTS = ['Project (Fixed Scope)', 'Dedicated Team', 'Managed Service'];

const DISCOVERY_STEPS = [
  {
    icon: Calendar,
    title: 'Step 1: Instant Scheduling',
    desc: 'After submitting the form, you’ll receive a calendar link to book your call—or our solutions manager will follow up within 1 business day.',
  },
  {
    icon: PhoneCall,
    title: 'Step 2: Discovery Call',
    desc: 'This initial conversation allows us to understand your EDI, TMS/WMS, or AI automation challenges so we can recommend the right solution.',
  },
  {
    icon: Monitor,
    title: 'Step 3: Your Tailored Demo & Plan',
    desc: 'If your needs align with our expertise, we’ll present a tailored walkthrough, scope, and engagement plan focused on what matters most to your team.',
  },
];

export function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>(['EDI Services']);
  const [budget, setBudget] = useState('Managed Service');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (s: string) => {
    setSelectedServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <section className="section-wrapper">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 14 }}>
            <Link to="/">Home</Link> / <span>Contact</span>
          </div>

          <div className="contact-split-grid">
            <div className="contact-split-left">
              <div>
                <h1 className="h1 contact-split-heading">
                  Let’s Build Something Great Together
                </h1>
                <p className="body-large text-muted" style={{ margin: '12px 0 0', maxWidth: 520 }}>
                  Share your project goals and our team will respond within 1 business day with a tailored estimate.
                </p>
              </div>

              <div className="contact-steps-list">
                {DISCOVERY_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="contact-step-item">
                      <div className="contact-step-header">
                        <span className="contact-step-icon">
                          <Icon size={20} />
                        </span>
                        <h2 className="h6" style={{ fontWeight: 600 }}>{step.title}</h2>
                      </div>
                      <p className="body-small text-muted contact-step-desc">{step.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="contact-direct-line">
                <span>
                  You can also reach us at{' '}
                  <a href="mailto:info@logisticsstudio.com" className="contact-direct-link">
                    info@logisticsstudio.com
                  </a>{' '}
                  or{' '}
                  <a href="tel:+12162937917" className="contact-direct-link">
                    +1(216) 293 7917
                  </a>
                </span>
                <div className="body-small text-muted" style={{ marginTop: 4 }}>
                  14 Years in Logistics • 400+ Engineers
                </div>
              </div>
            </div>

            <div className="contact-form-panel">
              {submitted ? (
                <div className="contact-success-state">
                  <CheckCircle2 size={44} color="var(--color-brand)" />
                  <h2 className="h3">Thank you, {name}!</h2>
                  <p className="text-muted" style={{ margin: 0 }}>
                    We’ve received your request for{' '}
                    <strong>{selectedServices.join(', ') || 'your project'}</strong> ({budget}). Our
                    solutions manager will reach out to <strong>{email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ alignSelf: 'flex-start', marginTop: 8, background: '#fff' }}
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-panel-form">
                  <div className="contact-form-2col">
                    <input
                      id="contact-name"
                      required
                      type="text"
                      className="form-field"
                      placeholder="Your Name *"
                      aria-label="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <input
                      id="contact-email"
                      required
                      type="email"
                      className="form-field"
                      placeholder="Work Email *"
                      aria-label="Work Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                      id="contact-company"
                      type="text"
                      className="form-field"
                      placeholder="Company Name"
                      aria-label="Company Name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                    <input
                      id="contact-phone"
                      type="tel"
                      className="form-field"
                      placeholder="Phone Number"
                      aria-label="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div>
                    <span className="contact-group-label">Services you need</span>
                    <div className="contact-pills-wrap">
                      {SERVICES_OPTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`filter-pill contact-pill-sm ${selectedServices.includes(s) ? 'is-active' : ''}`}
                          onClick={() => toggleService(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="contact-group-label">Estimated budget</span>
                    <div className="contact-pills-wrap">
                      {BUDGET_OPTS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          className={`filter-pill contact-pill-sm ${budget === b ? 'is-active' : ''}`}
                          onClick={() => setBudget(b)}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    id="contact-details"
                    rows={4}
                    className="form-field"
                    placeholder="What are your project details, timeline, and goals?"
                    aria-label="Project Details"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />

                  <button type="submit" className="btn-brand" style={{ alignSelf: 'flex-start' }}>
                    Send Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
