import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/services';
import { AboutArchitectureVisual } from '../components/AbstractVisuals';
import Reveal from '../components/Reveal';

const PHILOSOPHY = [
  {
    code: '01',
    title: 'Engineering over hype.',
    description:
      'We evaluate technologies based on durability, clarity, and fit for the operational problem—never trends or spectacle.',
  },
  {
    code: '02',
    title: 'Practical solutions over unnecessary complexity.',
    description:
      'Every component adds maintenance surface. We build the simplest architecture capable of solving the problem reliably.',
  },
  {
    code: '03',
    title: 'Reliability over shortcuts.',
    description:
      'Input validation, clear failure states, edge-case testing, and documentation are built into the foundation rather than bolted on later.',
  },
  {
    code: '04',
    title: 'Human oversight and responsible AI.',
    description:
      'Automation should strengthen human judgment, not bypass it. Approval steps, boundaries, and manual overrides stay visible and accessible.',
  },
  {
    code: '05',
    title: 'Continuous improvement.',
    description:
      'Systems evolve alongside the organizations that run them. Monitoring real usage and refining rules keeps workflows accurate over time.',
  },
];

const CORE_VALUES = [
  {
    code: '01',
    title: 'Innovation',
    description:
      'Applying modern AI and engineering methods thoughtfully where they unlock meaningful capability.',
  },
  {
    code: '02',
    title: 'Transparency',
    description:
      'Plain-language planning, inspectable logic, and honest guidance on what automation should—and should not—handle.',
  },
  {
    code: '03',
    title: 'Accountability',
    description:
      'Clear ownership, defined review checkpoints, and dependable execution across every stage of delivery.',
  },
  {
    code: '04',
    title: 'Adaptability',
    description:
      'Modular architectures designed to connect cleanly with evolving tools, workflows, and business priorities.',
  },
  {
    code: '05',
    title: 'Quality',
    description:
      'Disciplined engineering standards, careful testing, and maintainable handoff documentation on every build.',
  },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = `About AIVEXEL — ${BRAND.tagline}`;
  }, []);

  return (
    <main id="main-content" className="editorial-page">
      {/* ---------- Editorial Hero ---------- */}
      <section className="ed-hero">
        <div className="container">
          <nav className="ed-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>About AIVEXEL</span>
          </nav>

          <div className="about-hero-grid">
            <div>
              <h1 className="ed-title">
                {BRAND.tagline}
              </h1>
              <p className="ed-lead">
                A global AI engineering and automation company building intelligent systems,
                connected workflows, and custom software designed for practical, long-term
                operational value.
              </p>
              <div className="ed-actions">
                <Link to="/contact" className="btn btn--primary">
                  Discuss Your Project <span className="btn__arrow">↗</span>
                </Link>
                <Link to="/approach" className="text-link">
                  Explore our approach <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="about-hero-visual">
              <AboutArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 01 / Who We Are ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="about-statement-row">
              <p className="ed-kicker ed-kicker--accent">Who we are</p>
              <div>
                <h2 className="about-statement-text">
                  AIVEXEL is a technology engineering company focused on developing
                  intelligent automation systems, AI-powered applications and custom
                  business solutions for organizations worldwide.
                </h2>
                <p className="ed-copy" style={{ marginTop: 22, maxWidth: 680 }}>
                  We partner with operational and technical teams alike—turning fragmented
                  manual processes, disconnected software, and emerging AI capabilities into
                  structured systems that are clear to inspect, straightforward to use, and
                  built to endure.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 02 & 03 / Mission & Vision ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-two-col">
              <article className="about-pillar-block">
                <p className="ed-kicker ed-kicker--accent">Our mission</p>
                <h2 className="about-pillar-title">
                  Make advanced AI and automation practically useful, accessible and
                  valuable to businesses.
                </h2>
                <p className="ed-copy" style={{ marginTop: 18 }}>
                  Too many AI initiatives stay trapped as fragile prototypes. Our focus is
                  translating capable technology into calm, dependable workflows that
                  solve everyday operational challenges cleanly.
                </p>
              </article>

              <article className="about-pillar-block">
                <p className="ed-kicker ed-kicker--accent">Our vision</p>
                <h2 className="about-pillar-title">
                  Help build a world where businesses operate through intelligent,
                  connected and adaptive technology systems.
                </h2>
                <p className="ed-copy" style={{ marginTop: 18 }}>
                  Organizations thrive when software absorbs repetitive coordination and
                  leaves people free to exercise judgment, creativity, and care—supported
                  by clear data and responsive infrastructure.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 04 / Engineering Philosophy ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <p className="ed-kicker">Our engineering philosophy</p>
                <h2 className="ed-h2">
                  Principles that guide
                  <span>every system we engineer.</span>
                </h2>
              </div>
              <p className="ed-copy">
                Whether designing a focused assistant or integrating backend systems, five
                engineering commitments shape how we make technical decisions.
              </p>
            </div>
          </Reveal>

          <div className="ed-approach-list">
            {PHILOSOPHY.map((item, idx) => (
              <Reveal key={item.code} delay={idx * 45} variant="up">
                <article className="ed-approach-row">
                  <span className="ed-approach-row__num">{item.code}</span>
                  <h3 className="ed-approach-row__title">{item.title}</h3>
                  <p className="ed-approach-row__detail">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 05 / Core Values ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <p className="ed-kicker ed-kicker--accent">Our core values</p>
                <h2 className="ed-h2">
                  Five values behind
                  <span>how we collaborate.</span>
                </h2>
              </div>
              <p className="ed-copy">
                Clear engineering works best when paired with direct communication, realistic
                expectations, and respect for the teams who operate the final system.
              </p>
            </div>
          </Reveal>

          <div className="about-values-grid">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.code} delay={idx * 50} variant="up">
                <article className="about-value-item">
                  <span className="about-value-item__num">{val.code}</span>
                  <h3 className="about-value-item__title">{val.title}</h3>
                  <p className="about-value-item__desc">{val.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-cta" style={{ borderBottom: 0, paddingBottom: 0 }}>
              <div>
                <h2 className="ed-h2">
                  Have an operational challenge
                  <span>worth engineering properly?</span>
                </h2>
                <p className="ed-copy" style={{ marginTop: 14 }}>
                  Share the workflow, tools, and goals you want to simplify. We will help
                  outline a clear, practical first step.
                </p>
              </div>
              <div className="ed-actions" style={{ marginTop: 0 }}>
                <Link to="/contact" className="btn btn--primary">
                  Discuss Your Project <span className="btn__arrow">↗</span>
                </Link>
                <Link to="/services" className="text-link">
                  View services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
