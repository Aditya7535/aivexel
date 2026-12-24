import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { INDUSTRIES, getServiceBySlug } from '../data/services';
import Reveal from '../components/Reveal';

export default function IndustriesPage() {
  const [selectedSlug, setSelectedSlug] = useState('all');

  useEffect(() => {
    document.title = 'Industries — AIVEXEL';
  }, []);

  const visibleIndustries =
    selectedSlug === 'all'
      ? INDUSTRIES
      : INDUSTRIES.filter((item) => item.slug === selectedSlug);

  return (
    <main id="main-content" className="editorial-page">
      {/* ---------- Editorial Hero ---------- */}
      <section className="ed-hero">
        <div className="container">
          <nav className="ed-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Industries</span>
          </nav>

          <h1 className="ed-title">
            Automation shaped around
            <span>how your sector operates.</span>
          </h1>
          <p className="ed-lead">
            Every industry manages enquiries, documents, scheduling, and internal handoffs
            differently. Explore practical AI and automation patterns across eight core
            sectors—with clear human oversight built in.
          </p>
          <div className="ed-actions">
            <Link to="/contact" className="btn btn--primary">
              Discuss Your Project <span className="btn__arrow">↗</span>
            </Link>
            <Link to="/services" className="text-link">
              Explore all 5 services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Subtle Sector Filter Index ---------- */}
      <section className="ed-filter-bar" aria-label="Filter industries">
        <div className="container">
          <div className="ed-filter-list" role="tablist" aria-label="Industry filter">
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === 'all'}
              className={`ed-filter-btn ${selectedSlug === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedSlug('all')}
            >
              All Industries ({INDUSTRIES.length})
            </button>
            {INDUSTRIES.map((industry) => (
              <button
                key={industry.slug}
                type="button"
                role="tab"
                aria-selected={selectedSlug === industry.slug}
                className={`ed-filter-btn ${selectedSlug === industry.slug ? 'is-active' : ''}`}
                onClick={() => setSelectedSlug(industry.slug)}
              >
                <span className="ed-filter-btn__num">{industry.code}</span>
                <span>{industry.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Editorial Industry Playbooks ---------- */}
      <section className="ed-section">
        <div className="container">
          <div className="ed-industries-list">
            {visibleIndustries.map((industry, index) => (
              <Reveal key={industry.slug} delay={Math.min(index * 45, 180)} variant="up">
                <article
                  id={industry.slug}
                  className="ed-industry-row"
                  aria-labelledby={`industry-title-${industry.slug}`}
                >
                  <div className="ed-industry-row__head">
                    <span className="ed-industry-row__num">{industry.code}</span>
                    <div>
                      <h2
                        id={`industry-title-${industry.slug}`}
                        className="ed-industry-row__title"
                      >
                        {industry.name}
                      </h2>
                      <p className="ed-industry-row__summary">{industry.summary}</p>
                    </div>
                  </div>

                  <div className="ed-industry-row__grid">
                    <div className="ed-industry-col">
                      <h3>Common operational challenges</h3>
                      <ul>
                        {industry.challenges.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="ed-industry-col">
                      <h3>Relevant AI &amp; automation solutions</h3>
                      <ul>
                        {industry.solutions.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="ed-industry-col">
                      <h3>Practical business applications</h3>
                      <ul>
                        {industry.applications.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="ed-industry-col">
                      <h3>Potential workflow improvements</h3>
                      <ul>
                        {industry.improvements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="ed-industry-row__foot">
                    <div className="ed-industry-services">
                      <span className="ed-industry-services__label">Relevant services</span>
                      <div className="ed-industry-services__links">
                        {industry.recommendedServices.map((slug) => {
                          const svc = getServiceBySlug(slug);
                          if (!svc) return null;
                          return (
                            <Link
                              key={slug}
                              to={`/services/${slug}`}
                              className="text-link"
                            >
                              {svc.title} <span aria-hidden="true">↗</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <Link to="/contact" className="text-link text-link--cta">
                      Discuss Your Project <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="ed-footnote">
            Note: The scenarios above describe typical operational patterns and potential
            improvements across industries. They do not represent client case studies,
            testimonials, or guaranteed numerical outcomes.
          </p>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-cta" style={{ borderBottom: 0, paddingBottom: 0 }}>
              <div>
                <h2 className="ed-h2">
                  Don’t see your exact sector?
                  <span>We work around your process.</span>
                </h2>
                <p className="ed-copy" style={{ marginTop: 14 }}>
                  If your team coordinates enquiries, records, approvals, or customer
                  updates across tools, we can help map a practical first step.
                </p>
              </div>
              <div className="ed-actions" style={{ marginTop: 0 }}>
                <Link to="/contact" className="btn btn--primary">
                  Discuss Your Project <span className="btn__arrow">↗</span>
                </Link>
                <Link to="/demo" className="text-link">
                  Try interactive demo <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
