import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_FAQ } from '../data/services';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Discuss Your Project — Contact AIVEXEL';
  }, []);

  return (
    <main id="main-content" className="editorial-page">
      {/* ---------- Editorial Hero ---------- */}
      <section className="ed-hero">
        <div className="container">
          <nav className="ed-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </nav>

          <h1 className="ed-title">Discuss Your Project</h1>
          <p className="ed-lead">
            AIVEXEL partners with organizations worldwide to engineer intelligent automation,
            AI-powered applications, and custom integrations. Share your requirements below
            to start with a clear, structured scope.
          </p>
        </div>
      </section>

      {/* ---------- Enquiry Form & Process Overview ---------- */}
      <section className="ed-section ed-section--subtle">
        <div className="container">
          <div className="contact-layout contact-layout--editorial">
            <Reveal variant="up">
              <div className="contact-aside">
                <h2 className="ed-h2" style={{ fontSize: 'clamp(26px, 2.8vw, 34px)' }}>
                  A straightforward
                  <span>first conversation.</span>
                </h2>

                <div className="contact-steps">
                  <div className="contact-step-row">
                    <span className="contact-step-row__num">01</span>
                    <div>
                      <h3>Review requirements</h3>
                      <p>
                        Outline the workflow, connected applications, and operational goals
                        that matter most.
                      </p>
                    </div>
                  </div>
                  <div className="contact-step-row">
                    <span className="contact-step-row__num">02</span>
                    <div>
                      <h3>Assess technical fit</h3>
                      <p>
                        Determine where clear rules, AI agents, or custom integrations deliver
                        the cleanest solution.
                      </p>
                    </div>
                  </div>
                  <div className="contact-step-row">
                    <span className="contact-step-row__num">03</span>
                    <div>
                      <h3>Define architecture &amp; roadmap</h3>
                      <p>
                        Agree on deliverables, human oversight checkpoints, and deployment
                        steps prior to engineering.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="contact-aside__meta">
                  <p className="contact-aside__note">
                    Serving organizations globally through remote, asynchronous-friendly
                    engineering collaboration. Contact details and live submission endpoints
                    can be connected securely via backend configuration prior to launch.
                  </p>
                  <Link to="/demo" className="text-link" style={{ marginTop: 14 }}>
                    Explore the interactive lead demo <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={60} variant="up">
              <ContactForm idPrefix="contact-page" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Common Questions ---------- */}
      <section className="ed-section">
        <div className="container">
          <Reveal>
            <div className="ed-split-header">
              <div>
                <h2 className="ed-h2">
                  Before you submit
                  <span>your enquiry.</span>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="ed-capabilities">
            {CONTACT_FAQ.map((item, idx) => (
              <Reveal key={item.question} delay={idx * 45} variant="up">
                <article className="ed-cap-item">
                  <span className="ed-cap-item__num">0{idx + 1}</span>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
