import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/services';
import Reveal from '../components/Reveal';

export default function ServicesPage() {
  useEffect(() => {
    document.title = 'Services — AIVEXEL';
  }, []);

  return (
    <main id="main-content" className="editorial-page">
      {/* ---------- Services Hero ---------- */}
      <section className="ed-hero">
        <div className="container">
          <nav className="ed-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Services</span>
          </nav>

          <h1 className="ed-title">
            Five engineering disciplines.
            <span>Designed around real work.</span>
          </h1>
          <p className="ed-lead">
            Every engagement is scoped directly around your operational requirements,
            connected tools, and internal controls.
          </p>
          <div className="ed-actions">
            <Link to="/contact" className="btn btn--primary">
              Discuss Your Project <span className="btn__arrow">↗</span>
            </Link>
            <Link to="/approach" className="text-link">
              How we deliver <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Editorial Index of 5 Services ---------- */}
      <section className="ed-section">
        <div className="container">
          <div className="ed-index">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={index * 55} variant="up">
                <article className="ed-service-row">
                  <div className="ed-service-row__num">{service.code}</div>

                  <div className="ed-service-row__main">
                    <h2 className="ed-service-row__title">
                      <Link to={`/services/${service.slug}`}>{service.title}</Link>
                    </h2>
                    <p className="ed-service-row__summary">{service.summary}</p>
                    <div className="ed-service-row__cta">
                      <Link to={`/services/${service.slug}`} className="text-link">
                        View service details <span aria-hidden="true">↗</span>
                      </Link>
                      <Link to="/contact" className="text-link text-link--muted">
                        Discuss Your Project <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>

                  <ul className="ed-service-row__list" aria-label={`${service.title} key capabilities`}>
                    {service.capabilities.map((cap) => (
                      <li key={cap.title}>{cap.title}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Editorial Guide: Where to Begin ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">
                  Begin with the bottleneck
                  <span>that slows your team most.</span>
                </h2>
              </div>
              <p className="ed-copy">
                Most organizations start with a single focused workflow rather than a
                company-wide overhaul. Every project is scoped after reviewing your tools,
                team review preferences, and priorities.
              </p>
            </div>
          </Reveal>

          <div className="ed-guide-list">
            {[
              {
                prompt: 'Customer questions and internal knowledge take too long to answer',
                service: SERVICES[0],
              },
              {
                prompt: 'Manual copying and multi-step handoffs stall daily operations',
                service: SERVICES[1],
              },
              {
                prompt: 'Inbound leads arrive disorganized or miss timely follow-up',
                service: SERVICES[2],
              },
              {
                prompt: 'Enquiries, bookings, and escalations overwhelm front-desk teams',
                service: SERVICES[3],
              },
              {
                prompt: 'Proprietary workflows or internal data outgrow off-the-shelf tools',
                service: SERVICES[4],
              },
            ].map((item, idx) => (
              <Reveal key={item.service.slug} delay={idx * 45} variant="up">
                <Link to={`/services/${item.service.slug}`} className="ed-guide-row">
                  <span className="ed-guide-row__prompt">{item.prompt}</span>
                  <span className="ed-guide-row__target">
                    {item.service.title} <span aria-hidden="true">↗</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-cta">
              <div>
                <h2 className="ed-h2">Ready to scope a practical first build?</h2>
                <p className="ed-copy" style={{ marginTop: 14 }}>
                  Share the workflow you want to improve. We will respond with clear
                  architectural thinking tailored to your operation.
                </p>
              </div>
              <div className="ed-actions" style={{ marginTop: 0 }}>
                <Link to="/contact" className="btn btn--primary">
                  Discuss Your Project <span className="btn__arrow">↗</span>
                </Link>
                <Link to="/demo" className="text-link">
                  Explore live demo <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
