import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  APPROACH_COMPARISON,
  ENGINEERING_PRINCIPLES,
  PROCESS_STEPS,
} from '../data/services';
import Reveal from '../components/Reveal';

function MethodologyDiagram({ activeIndex, onSelect }) {
  const nodes = [
    { x: 90, label: 'Discover', code: '01' },
    { x: 270, label: 'Architect', code: '02' },
    { x: 450, label: 'Engineer', code: '03' },
    { x: 630, label: 'Deploy', code: '04' },
    { x: 810, label: 'Optimize', code: '05' },
  ];

  return (
    <svg
      className="method-diagram__svg"
      viewBox="0 0 900 185"
      fill="none"
      role="img"
      aria-label="Five-stage engineering cycle: Discover, Architect, Engineer, Deploy, Optimize with continuous feedback loop"
    >
      {/* Main linear flow spine */}
      <line x1="90" y1="68" x2="810" y2="68" stroke="rgba(148,163,184,0.2)" strokeWidth="1.2" />
      <path
        className="svg-flow-line method-flow-line"
        d="M90 68H810"
        stroke="#22D3EE"
        strokeWidth="1.8"
      />

      {/* Continuous feedback return arc from 05 Optimize back to 01 Discover */}
      <path
        d="M810 92V132C810 148 796 158 780 158H120C104 158 90 148 90 132V92"
        stroke="rgba(59,130,246,0.26)"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />
      <path
        className="svg-flow-line svg-flow-line--slow"
        d="M810 92V132C810 148 796 158 780 158H120C104 158 90 148 90 132V92"
        stroke="#3B82F6"
        strokeWidth="1.5"
      />
      <text
        x="450"
        y="176"
        textAnchor="middle"
        fill="#6B788D"
        fontSize="10"
        fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
      >
        Continuous feedback loop
      </text>

      {/* Stage Nodes */}
      {nodes.map((node, idx) => {
        const isActive = idx === activeIndex;
        return (
          <g
            key={node.code}
            className="method-diagram__node"
            onClick={() => onSelect(idx)}
            role="button"
            tabIndex={0}
            aria-label={`Inspect stage ${node.code}: ${node.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(idx);
              }
            }}
          >
            {/* Outer subtle selection ring */}
            <circle
              cx={node.x}
              cy="68"
              r={isActive ? 28 : 22}
              fill={isActive ? 'rgba(34,211,238,0.1)' : '#070A0F'}
              stroke={isActive ? '#22D3EE' : 'rgba(148,163,184,0.34)'}
              strokeWidth={isActive ? 1.5 : 1.1}
              style={{ transition: 'all 260ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />
                <text
              x={node.x}
              y="72"
              textAnchor="middle"
              fill={isActive ? '#67E8F9' : '#CBD5E1'}
              fontSize="11"
              fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
              fontWeight="600"
            >
              {node.code}
            </text>
            <text
              x={node.x}
              y="26"
              textAnchor="middle"
              fill={isActive ? '#F4F7FB' : '#7B889D'}
              fontSize="11"
              fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
              fontWeight={isActive ? '600' : '500'}
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function ApproachPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PROCESS_STEPS[activeIndex];

  useEffect(() => {
    document.title = 'Our Approach — AIVEXEL';
  }, []);

  return (
    <main id="main-content" className="editorial-page">
      {/* ---------- Editorial Hero ---------- */}
      <section className="ed-hero">
        <div className="container">
          <nav className="ed-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Our Approach</span>
          </nav>

          <h1 className="ed-title">
            A five-stage engineering
            <span>methodology built for reliability.</span>
          </h1>
          <p className="ed-lead">
            AIVEXEL moves deliberately from understanding the operational problem to
            architecting, building, deploying, and evolving dependable AI and automation
            systems inside your environment.
          </p>
          <div className="ed-actions">
            <Link to="/contact" className="btn btn--primary">
              Discuss Your Project <span className="btn__arrow">↗</span>
            </Link>
            <Link to="/demo" className="text-link">
              Inspect live example <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Interactive Five-Stage Architecture Strip ---------- */}
      <section className="ed-section ed-section--subtle" aria-label="Interactive methodology diagram">
        <div className="container">
          <Reveal>
            <div className="method-diagram">
              <div className="method-diagram__head">
                <span className="method-diagram__hint">Select any stage to inspect details</span>
              </div>

              <div className="method-diagram__canvas">
                <MethodologyDiagram activeIndex={activeIndex} onSelect={setActiveIndex} />
              </div>

              {/* Clean interactive selector rail */}
              <div className="method-rail" role="tablist" aria-label="Methodology stages">
                {PROCESS_STEPS.map((stage, idx) => (
                  <button
                    key={stage.code}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    className={`method-rail__btn ${activeIndex === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="method-rail__code">{stage.code}</span>
                    <span className="method-rail__label">{stage.title}</span>
                  </button>
                ))}
              </div>

              {/* Live Focus Readout */}
              <div key={activeStage.code} className="method-focus" role="tabpanel">
                <div className="method-focus__lead">
                  <span className="method-focus__num">{activeStage.code}</span>
                  <h2 className="method-focus__title">{activeStage.title}</h2>
                  <p className="method-focus__desc">{activeStage.description}</p>
                </div>

                <div className="method-focus__cols">
                  <div>
                    <h3>Core focus</h3>
                    <ul className="ed-clean-list">
                      {activeStage.activities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3>Key outputs</h3>
                    <ul className="ed-clean-list">
                      {activeStage.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="method-focus__checkpoint">
                      <strong>Stage checkpoint:</strong> {activeStage.checkpoint}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Complete Editorial Breakdown of All Five Stages ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">
                  Clear accountability
                  <span>across every stage.</span>
                </h2>
              </div>
              <p className="ed-copy">
                Every stage has defined engineering activities, practical outputs, and a
                review checkpoint before transitioning forward—keeping both executive
                stakeholders and technical teams aligned.
              </p>
            </div>
          </Reveal>

          <div className="method-full-list">
            {PROCESS_STEPS.map((stage, idx) => (
              <Reveal key={stage.code} delay={idx * 45} variant="up">
                <article
                  id={`stage-${stage.code}`}
                  className="method-row"
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <div className="method-row__num">{stage.code}</div>

                  <div className="method-row__heading">
                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>
                  </div>

                  <div className="method-row__detail">
                    <ul className="method-row__activities">
                      {stage.activities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="method-row__deliverables">
                      <span>Outputs:</span> {stage.deliverables.join(' · ')}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Side-by-Side Comparison ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">
                  Fragile quick fixes vs.
                  <span>engineered automation.</span>
                </h2>
              </div>
              <p className="ed-copy">
                How our structured methodology differs from ad-hoc scripts and unmonitored
                AI experiments.
              </p>
            </div>
          </Reveal>

          <Reveal variant="up">
            <div className="compare-table" role="table" aria-label="Approach comparison">
              <div className="compare-table__row compare-table__head" role="row">
                <span role="columnheader">Dimension</span>
                <span role="columnheader">Typical fragile setup</span>
                <span role="columnheader">AIVEXEL approach</span>
              </div>
              {APPROACH_COMPARISON.map((row) => (
                <div className="compare-table__row" role="row" key={row.topic}>
                  <strong role="cell">{row.topic}</strong>
                  <span role="cell" className="compare-table__muted">
                    {row.typical}
                  </span>
                  <span role="cell" className="compare-table__accent">
                    {row.aivexel}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Principles ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">
                  Commitments behind
                  <span>every architectural decision.</span>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="ed-capabilities">
            {ENGINEERING_PRINCIPLES.map((principle, idx) => (
              <Reveal key={principle.code} delay={idx * 50} variant="up">
                <article className="ed-cap-item">
                  <span className="ed-cap-item__num">{principle.code}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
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
                  Start with a focused
                  <span>Discover conversation.</span>
                </h2>
                <p className="ed-copy" style={{ marginTop: 14 }}>
                  Share the workflow, existing tools, and operational challenge. We’ll help
                  outline a clear technical path forward.
                </p>
              </div>
              <div className="ed-actions" style={{ marginTop: 0 }}>
                <Link to="/contact" className="btn btn--primary">
                  Discuss Your Project <span className="btn__arrow">↗</span>
                </Link>
                <Link to="/services" className="text-link">
                  Explore services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
