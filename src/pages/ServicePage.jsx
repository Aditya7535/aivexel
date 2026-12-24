import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getServiceBySlug, SERVICES } from '../data/services';
import { ServiceSchematic } from '../components/AbstractVisuals';
import Reveal from '../components/Reveal';

export default function ServicePage({ slug: propSlug }) {
  const params = useParams();
  const slug = propSlug || params.slug;
  const service = getServiceBySlug(slug);

  useEffect(() => {
    document.title = service ? `${service.title} — AIVEXEL` : 'Services — AIVEXEL';
  }, [service]);

  if (!service) {
    return (
      <main id="main-content" className="ed-section">
        <div className="container">
          <p className="ed-kicker">NOT FOUND</p>
          <h1 className="ed-title">Service not found.</h1>
          <p className="ed-lead">Return to the Services index to explore all five disciplines.</p>
          <div className="ed-actions">
            <Link to="/services" className="btn btn--primary">
              View all services
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const siblings = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <main id="main-content" className="editorial-page">
      {/* ---------- Editorial Hero ---------- */}
      <section className="ed-hero">
        <div className="container">
          <nav className="ed-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span>{service.title}</span>
          </nav>

          <h1 className="ed-title">
            {service.headline}
            <span>{service.headlineAccent}</span>
          </h1>
          <p className="ed-lead">{service.heroDescription}</p>
          <div className="ed-actions">
            <Link to="/contact" className="btn btn--primary">
              Discuss Your Project <span className="btn__arrow">↗</span>
            </Link>
            <Link to="/demo" className="text-link">
              Try interactive demo <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Business Problem & Engineering Solution ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-two-col">
              <div className="ed-prose-block">
                <p className="ed-kicker ed-kicker--accent">The business problem</p>
                <h2 className="ed-h2">Why manual approaches fall short</h2>
                <p className="ed-copy">{service.problemStatement}</p>
              </div>

              <div className="ed-prose-block">
                <p className="ed-kicker ed-kicker--accent">The engineering solution</p>
                <h2 className="ed-h2">How AIVEXEL builds it</h2>
                <p className="ed-copy">{service.approachStatement}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Key Capabilities ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">
                  Core areas covered
                  <span>by {service.shortTitle}.</span>
                </h2>
              </div>
              <p className="ed-copy">
                Each capability is designed to fit cleanly alongside your existing software
                and internal team responsibilities.
              </p>
            </div>
          </Reveal>

          <div className="ed-capabilities">
            {service.capabilities.map((cap, index) => (
              <Reveal key={cap.index} delay={index * 55} variant="up">
                <article className="ed-cap-item">
                  <span className="ed-cap-item__num">{cap.index}</span>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Illustrative Workflow ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">{service.illustrativeWorkflow.title}</h2>
              </div>
              <p className="ed-copy">{service.illustrativeWorkflow.caption}</p>
            </div>
          </Reveal>

          <Reveal variant="up">
            <div className="ed-diagram-frame">
              <ServiceSchematic type={service.visualType} />
            </div>
          </Reveal>

          <div className="ed-workflow-steps">
            {service.illustrativeWorkflow.steps.map((item, idx) => (
              <Reveal key={item.stage} delay={idx * 65} variant="up">
                <div className="ed-workflow-step">
                  <div className="ed-workflow-step__meta">
                    <span>0{idx + 1}</span>
                    <span>{item.stage}</span>
                  </div>
                  <h3>{item.label}</h3>
                  <p>{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Implementation Approach ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">
                  From discovery
                  <span>to dependable operation.</span>
                </h2>
              </div>
              <p className="ed-copy">
                We move deliberately through four clear stages so your team understands,
                tests, and approves every transition before launch.
              </p>
            </div>
          </Reveal>

          <div className="ed-approach-list">
            {service.implementationApproach.map((phase, idx) => (
              <Reveal key={phase.step} delay={idx * 55} variant="up">
                <div className="ed-approach-row">
                  <span className="ed-approach-row__num">{phase.step}</span>
                  <h3 className="ed-approach-row__title">{phase.title}</h3>
                  <p className="ed-approach-row__detail">{phase.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Guardrails & Connected Systems ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-two-col">
              <div className="ed-prose-block">
                <h2 className="ed-h2">Built with clear safeguards</h2>
                <ul className="ed-clean-list">
                  {service.guardrails.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="ed-prose-block">
                <h2 className="ed-h2">Systems we typically connect</h2>
                <ul className="ed-clean-list ed-clean-list--two">
                  {service.integrationSurface.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- CTA & Other Services ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-cta">
              <div>
                <h2 className="ed-h2">
                  Ready to discuss your {service.shortTitle.toLowerCase()} project?
                </h2>
                <p className="ed-copy" style={{ marginTop: 14 }}>
                  Tell us about the workflow, tools, and operational goals. Every engagement
                  is scoped individually around your team and systems.
                </p>
              </div>
              <div className="ed-actions" style={{ marginTop: 0 }}>
                <Link to="/contact" className="btn btn--primary">
                  Discuss Your Project <span className="btn__arrow">↗</span>
                </Link>
                <Link to="/services" className="text-link">
                  All services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="ed-siblings">
              <p className="ed-kicker" style={{ marginBottom: 24 }}>
                Other services
              </p>
              <div className="ed-siblings-grid">
                {siblings.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className="ed-sibling-link"
                  >
                    <span className="ed-sibling-link__num">{item.code}</span>
                    <span className="ed-sibling-link__title">{item.title}</span>
                    <span className="ed-sibling-link__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
