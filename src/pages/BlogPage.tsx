import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';
import './SubPages.css';

export function BlogPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [category, setCategory] = useState('All');

  if (slug) {
    const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
    return (
      <div>
        <section className="page-hero">
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="breadcrumb">
              <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / <span>{post.category}</span>
            </div>
            <span className="tag-pill" style={{ marginBottom: 14 }}>{post.category} • {post.readTime}</span>
            <h1 className="h1" style={{ marginBottom: 18 }}>{post.title}</h1>
            <div className="body-small text-muted">
              By <strong style={{ color: 'var(--color-ink)' }}>{post.author}</strong> ({post.authorRole}) • {post.date}
            </div>
          </div>
        </section>

        <section className="section-wrapper">
          <div className="container" style={{ maxWidth: 860 }}>
            <p className="body-large" style={{ fontWeight: 500, marginBottom: 28 }}>{post.excerpt}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 48 }}>
              {post.content.map((para, i) => (
                <p key={i} className="text-muted" style={{ margin: 0, fontSize: 17, lineHeight: 1.75 }}>
                  {para}
                </p>
              ))}
            </div>
            <Link to="/blog" className="btn-outline">
              <ArrowLeft size={16} /> Back to All Articles
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const categories = ['All', 'EDI Services', 'Modernization', 'TMS / WMS', 'AI & Data Science'];
  const filtered = category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Blog</span>
          </div>
          <h1 className="h1" style={{ maxWidth: 780, marginBottom: 16 }}>
            Freight Orchestration, EDI &amp; Engineering Notes
          </h1>
          <p className="body-large text-muted" style={{ maxWidth: 660, margin: 0 }}>
            Field notes on TIE Kinetix-to-Cleo migrations, replacing point-to-point scripts, end-to-end Run R-20931 execution, and shadow-mode agent guardrails.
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
            {filtered.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="surface-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="tag-pill">{post.category}</span>
                  <span className="body-small text-muted">{post.readTime}</span>
                </div>
                <h2 className="h6" style={{ fontSize: 19 }}>{post.title}</h2>
                <p className="body-small text-muted" style={{ margin: 0, flex: 1 }}>{post.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid rgba(3,3,15,0.08)' }}>
                  <span className="body-small text-muted">{post.date}</span>
                  <span className="underlined-link" style={{ fontSize: 14 }}>
                    Read <ArrowUpRight size={15} />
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
