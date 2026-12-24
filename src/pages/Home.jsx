import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND,
  ENGINEERING_PRINCIPLES,
  HERO_PILLARS,
  INDUSTRIES,
  PROCESS_STEPS,
  SERVICES,
} from '../data/services';
import {
  EngineeringReticleDiagram,
  HeroArchitectureDiagram,
  HeroTopologyCanvas,
  ServiceSchematic,
} from '../components/AbstractVisuals';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import { ParallaxLayer, SpotlightCard } from '../components/MotionPrimitives';

export default function Home() {
  useEffect(() => {
    document.title = `AIVEXEL — ${BRAND.tagline}`;
  }, []);

  return (
    <main id="main-content">
      {/* ---------- Hero ---------- */}
      <section className="hero" aria-label="AIVEXEL overview">
        <HeroTopologyCanvas />
        <div className="hero-orb hero-orb--blue" aria-hidden="true" />
        <div className="hero-orb hero-orb--cyan" aria-hidden="true" />
        <div className="hero-grid-overlay" aria-hidden="true" />

        <div className="container hero-layout">
          <div>
            <p className="hero-tagline-text hero-enter hero-enter--1">
              {BRAND.tagline}
            </p>

            <h1 className="hero-title hero-enter hero-enter--2">
              Less busywork.
              <span className="line-accent">More time to grow.</span>
            </h1>

            <p className="hero-subtitle hero-enter hero-enter--3">
              AIVEXEL builds practical AI assistants and automated workflows that answer
              common questions, organize new leads, and keep your everyday apps working
              together—while your team stays in control.
            </p>

            <div className="hero-actions hero-enter hero-enter--4">
              <Link to="/contact" className="btn btn--primary">
                Discuss Your Project <span className="btn__arrow">↗</span>
              </Link>
              <Link to="/services" className="btn btn--ghost">
                Explore services <span className="btn__arrow btn__arrow--right">→</span>
              </Link>
            </div>
          </div>

          <div className="hero-enter hero-enter--5">
            <ParallaxLayer speed={-0.055} maxOffset={34}>
              <SpotlightCard tilt className="hero-console" aria-label="How AIVEXEL works in simple steps">
                <div className="hero-console__body">
                  <HeroArchitectureDiagram />
                </div>
                <div className="hero-console__footer">
                  <div className="hero-console__cell">
                    <span className="hero-console__key">Input &amp; rules</span>
                    <span className="hero-console__val">Smart Rules + AI</span>
                  </div>
                  <div className="hero-console__cell">
                    <span className="hero-console__key">Oversight</span>
                    <span className="hero-console__val">Team Approval</span>
                  </div>
                  <div className="hero-console__cell">
                    <span className="hero-console__key">Outcome</span>
                    <span className="hero-console__val">Clear &amp; Tracked</span>
                  </div>
                </div>
              </SpotlightCard>
            </ParallaxLayer>
          </div>
        </div>

        <div className="hero-strip">
          <div className="container hero-strip__inner">
            {HERO_PILLARS.map((pillar) => (
              <div className="hero-strip__item" key={pillar}>
                <span className="hero-strip__tick" aria-hidden="true" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services Showcase (All 5) ---------- */}
      <section className="section" id="services">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <h2 className="section-title" style={{ marginTop: 0 }}>
                  Five focused ways we help
                  <br />
                  <span className="muted">your business run smoother.</span>
                </h2>
              </div>
              <div>
                <p className="section-desc">
                  Each service connects clear business outcomes with dependable engineering
                  and actual deliverables your team owns.
                </p>
                <div style={{ marginTop: 18 }}>
                  <Link to="/services" className="text-link">
                    Compare all services &amp; deliverables <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="services-grid services-grid--five">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={index * 65} variant="scale">
                <SpotlightCard
                  as={Link}
                  tilt
                  to={`/services/${service.slug}`}
                  className="service-card"
                  aria-label={`Explore ${service.title}`}
                >
                  <div>
                    <div className="service-card__top">
                      <span className="service-card__code">{service.code}</span>
                      <span className="service-card__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </div>

                    <div className="service-card__visual">
                      <ServiceSchematic type={service.visualType} />
                    </div>

                    <h3 className="service-card__title">{service.title}</h3>
                    <p className="service-card__desc">{service.summary}</p>
                  </div>

                  <div className="service-card__footer-line">
                    <span>Explore {service.shortTitle}</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Interactive Demo Spotlight ---------- */}
      <section className="section section--alt" aria-label="Interactive lead qualification preview">
        <div className="container">
          <Reveal variant="scale">
            <SpotlightCard className="demo-spotlight">
              <div>
                <h2 className="demo-spotlight__title" style={{ marginTop: 0 }}>
                  See how smart lead sorting works in real time.
                </h2>
                <p className="demo-spotlight__text">
                  Test our simple interactive demo right in your browser. Pick a sample
                  customer enquiry, adjust the budget slider, and watch how it gets ranked as
                  Hot, Warm, or Nurture—with clear reasons for every point.
                </p>
                <div className="hero-actions" style={{ marginTop: 0 }}>
                  <Link to="/demo" className="btn btn--primary">
                    Try the lead demo <span className="btn__arrow">↗</span>
                  </Link>
                  <Link to="/services/crm-automation" className="btn btn--ghost">
                    See CRM automation <span className="btn__arrow btn__arrow--right">→</span>
                  </Link>
                </div>
              </div>

              <div className="demo-spotlight__preview" aria-hidden="true">
                <div className="preview-head">
                  <span>Example lead score</span>
                </div>
                {[
                  { label: 'Budget match', pct: 100, val: '35 / 35' },
                  { label: 'How soon', pct: 100, val: '30 / 30' },
                  { label: 'Clear request', pct: 100, val: '25 / 25' },
                  { label: 'Lead source', pct: 80, val: '08 / 10' },
                ].map((row, idx) => (
                  <div className="preview-row" key={row.label}>
                    <span className="preview-row__label">{row.label}</span>
                    <span className="preview-row__track">
                      <span
                        className="preview-row__fill preview-row__fill--animated"
                        style={{ width: `${row.pct}%`, animationDelay: `${idx * 140}ms` }}
                      />
                    </span>
                    <span className="preview-row__val">{row.val}</span>
                  </div>
                ))}
                <div className="preview-footer">
                  <span>Example score breakdown</span>
                  <strong>98 / 100 · HOT</strong>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* ---------- Industries Teaser ---------- */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <h2 className="section-title" style={{ marginTop: 0 }}>
                  Built around how
                  <br />
                  <span className="muted">different teams operate.</span>
                </h2>
              </div>
              <div>
                <p className="section-desc">
                  Explore practical workflow patterns across eight sectors—from consulting
                  and healthcare to SaaS, education, and logistics.
                </p>
                <div style={{ marginTop: 18 }}>
                  <Link to="/industries" className="text-link">
                    Explore all 8 industries <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="industry-teaser-grid industry-teaser-grid--eight">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.code} delay={idx * 45} variant="up">
                <SpotlightCard
                  as={Link}
                  to={`/industries#${industry.slug}`}
                  className="industry-teaser-card"
                >
                  <span className="service-card__code">{industry.code}</span>
                  <h3>{industry.name}</h3>
                  <p>{industry.improvements[0]}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Our Approach / Process Preview ---------- */}
      <section className="section section--alt" id="process">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <h2 className="section-title" style={{ marginTop: 0 }}>
                  Five clear stages.
                  <br />
                  <span className="muted">From discovery to scale.</span>
                </h2>
              </div>
              <div>
                <p className="section-desc">
                  Every engagement follows a disciplined lifecycle: Discover, Architect,
                  Engineer, Deploy, and Optimize.
                </p>
                <div style={{ marginTop: 18 }}>
                  <Link to="/approach" className="text-link">
                    Explore our 5-stage approach <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="ed-approach-list">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.code} delay={index * 50} variant="up">
                <Link to={`/approach#stage-${step.code}`} className="ed-approach-row ed-approach-row--link">
                  <span className="ed-approach-row__num">{step.code}</span>
                  <h3 className="ed-approach-row__title">{step.title}</h3>
                  <p className="ed-approach-row__detail">{step.description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About Preview ---------- */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-layout">
            <Reveal variant="left">
              <div>
                <h2 className="section-title" style={{ marginTop: 0 }}>
                  Practical AI that
                  <br />
                  <span className="accent">simply makes sense.</span>
                </h2>
                <p className="about-copy">
                  AIVEXEL helps organizations turn confusing AI ideas into calm, dependable
                  tools teams can actually use every day. No hype, no invented claims, and no
                  losing control of your customer relationships.
                </p>
                <div style={{ marginTop: 24 }}>
                  <Link to="/about" className="btn btn--ghost btn--sm">
                    More about AIVEXEL <span className="btn__arrow btn__arrow--right">→</span>
                  </Link>
                </div>

                <SpotlightCard className="about-visual-card">
                  <EngineeringReticleDiagram />
                </SpotlightCard>
              </div>
            </Reveal>

            <div className="principles-grid">
              {ENGINEERING_PRINCIPLES.map((principle, index) => (
                <Reveal key={principle.code} delay={index * 75} variant="right">
                  <SpotlightCard as="article" className="principle-card">
                    <span className="principle-card__code">{principle.code}</span>
                    <h3 className="principle-card__title">{principle.title}</h3>
                    <p className="principle-card__desc">{principle.description}</p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Contact Preview ---------- */}
      <section className="section section--alt" id="contact">
        <div className="container">
          <div className="contact-layout">
            <Reveal>
              <div>
                <h2 className="section-title" style={{ marginTop: 0 }}>
                  What task slows
                  <br />
                  <span className="muted">your team down most?</span>
                </h2>
                <p className="about-copy">
                  Tell us about one repetitive process you’d like to simplify. We’ll help you
                  picture a straightforward first step.
                </p>

                <div className="contact-notes">
                  <div className="contact-note">
                    <span className="contact-note__idx">01</span>
                    <p className="contact-note__text">
                      <strong>Start with one thing.</strong> Fix a single daily headache first
                      before changing anything else.
                    </p>
                  </div>
                  <div className="contact-note">
                    <span className="contact-note__idx">02</span>
                    <p className="contact-note__text">
                      <strong>Plain-English plan.</strong> You’ll see clearly what gets
                      automated and where your team approves steps.
                    </p>
                  </div>
                  <div className="contact-note">
                    <span className="contact-note__idx">03</span>
                    <p className="contact-note__text">
                      <strong>Local demo note.</strong> This form prepares a summary inside
                      your browser only and does not send data anywhere.
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: 22 }}>
                  <Link to="/contact" className="btn btn--primary btn--sm">
                    Discuss Your Project <span className="btn__arrow">↗</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
