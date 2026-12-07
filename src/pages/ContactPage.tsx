import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import './SubPages.css';

const SERVICES_OPTS = ['EDI Services', 'Trading Partner Onboarding', 'Strategy & Development', 'Dedicated Teams', 'AI & Data Science', 'Legacy Migration'];
const BUDGET_OPTS = ['Project (Fixed Scope)', 'Dedicated Team', 'Managed Service'];

export function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>(['EDI Services']);
  const [budget, setBudget] = useState('Managed Service');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Contact</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 780, marginBottom: 16 }}>
            Let’s Build Something Great Together
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 660, margin: 0 }}>
            Share your project goals and our team will respond within 1 business day with a tailored estimate.
          </p>
        </div>
      </section>

      <section className="section-wrapper">
        <div className="container detail-grid">
          <div>
            {submitted ? (
              <div className="surface-card" style={{ padding: 48, background: 'var(--color-field)' }}>
                <CheckCircle2 size={44} color="var(--color-brand)" />
                <h2 className="h3">Thank you, {name}!</h2>
                <p className="text-muted" style={{ margin: 0 }}>
                  We’ve received your request for <strong>{selectedServices.join(', ') || 'your project'}</strong> ({budget}). Our solutions manager will reach out to <strong>{email}</strong> shortly.
                </p>
                <button type="button" className="btn-outline" style={{ alignSelf: 'flex-start', marginTop: 12 }} onClick={() => setSubmitted(false)}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: 12 }}>Services you need</label>
                  <div className="filter-bar" style={{ marginBottom: 0 }}>
                    {SERVICES_OPTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={`filter-pill ${selectedServices.includes(s) ? 'is-active' : ''}`}
                        onClick={() => toggleService(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: 12 }}>Estimated budget</label>
                  <div className="filter-bar" style={{ marginBottom: 0 }}>
                    {BUDGET_OPTS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={`filter-pill ${budget === b ? 'is-active' : ''}`}
                        onClick={() => setBudget(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cards-grid-2">
                  <div>
                    <label htmlFor="contact-name" style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>Your Name *</label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      className="form-field"
                      placeholder="Alex Johnson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>Work Email *</label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      className="form-field"
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-details" style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>Project Details</label>
                  <textarea
                    id="contact-details"
                    rows={5}
                    className="form-field"
                    placeholder="Tell us about your product idea, timeline, and goals..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn-brand" style={{ alignSelf: 'flex-start' }}>
                  Send Request
                </button>
              </form>
            )}
          </div>

          <aside className="sidebar-box" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <h2 className="h5">Direct Contacts</h2>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Phone size={20} color="var(--color-brand)" />
              <div>
                <div className="body-small text-muted">Call us</div>
                <a href="tel:+12162937917" style={{ fontWeight: 600 }}>+1(216) 293 7917</a>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Mail size={20} color="var(--color-brand)" />
              <div>
                <div className="body-small text-muted">Email us</div>
                <a href="mailto:info@logisticsstudio.com" style={{ fontWeight: 600 }}>info@logisticsstudio.com</a>
              </div>
            </div>
            <div>
              <div className="body-small text-muted">Focus</div>
              <div style={{ fontWeight: 500 }}>14 Years in Logistics • 400+ Engineers</div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
