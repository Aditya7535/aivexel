import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '../components/MotionPrimitives';

const SAMPLE_LEADS = [
  {
    id: 'northstar',
    label: 'Northstar Studio',
    name: 'Jordan Lee',
    company: 'Northstar Studio',
    source: 'Website form',
    budget: 8500,
    need: 'Looking for a team to automate inbound lead routing and CRM updates.',
    urgency: 'This month',
    email: 'jordan@northstar.example',
  },
  {
    id: 'brightline',
    label: 'Brightline Dental',
    name: 'Maya Patel',
    company: 'Brightline Dental',
    source: 'Referral',
    budget: 3200,
    need: 'Interested in an appointment enquiry assistant for two locations.',
    urgency: 'This quarter',
    email: 'maya@brightline.example',
  },
  {
    id: 'solo',
    label: 'Solo Consulting',
    name: 'Alex Morgan',
    company: 'Solo Consulting',
    source: 'LinkedIn',
    budget: 600,
    need: 'Just researching general AI tools; no defined workflow yet.',
    urgency: 'Exploring',
    email: 'alex@solo.example',
  },
];

const EMPTY_LEAD = {
  id: 'custom',
  label: 'Custom lead',
  name: '',
  company: '',
  source: 'Website form',
  budget: 0,
  need: '',
  urgency: 'Exploring',
  email: '',
};

const PRESETS = {
  balanced: {
    label: 'Standard',
    budgetThreshold: 5000,
    weights: { budget: 35, urgency: 30, clarity: 25, source: 10 },
  },
  enterprise: {
    label: 'High-Budget',
    budgetThreshold: 10000,
    weights: { budget: 45, urgency: 25, clarity: 20, source: 10 },
  },
  velocity: {
    label: 'Fast-Start',
    budgetThreshold: 3000,
    weights: { budget: 25, urgency: 40, clarity: 25, source: 10 },
  },
};

function evaluateLead(lead, budgetThreshold, weights) {
  const safeBudget = Number.isFinite(Number(lead.budget)) ? Math.max(0, Number(lead.budget)) : 0;
  const needLen = (lead.need || '').trim().length;

  const totalWeight =
    weights.budget + weights.urgency + weights.clarity + weights.source || 1;

  // Ratio inside each factor
  const budgetRatio =
    safeBudget >= budgetThreshold ? 1 : safeBudget >= budgetThreshold / 2 ? 0.57 : 0.14;
  const budgetReason =
    safeBudget >= budgetThreshold
      ? `Meets your target budget ($${budgetThreshold.toLocaleString('en-US')}+)`
      : safeBudget >= budgetThreshold / 2
      ? `Close to target (at least $${Math.round(budgetThreshold / 2).toLocaleString('en-US')})`
      : `Lower than target (under $${Math.round(budgetThreshold / 2).toLocaleString('en-US')})`;

  const urgencyRatio =
    lead.urgency === 'This month' ? 1 : lead.urgency === 'This quarter' ? 0.67 : 0.17;
  const urgencyReason =
    lead.urgency === 'This month'
      ? 'Wants to get started right away'
      : lead.urgency === 'This quarter'
      ? 'Planning to start within a few months'
      : 'Just looking around for now';

  const clarityRatio = needLen >= 55 ? 1 : needLen >= 25 ? 0.6 : 0.2;
  const clarityReason =
    needLen >= 55
      ? 'Clear, specific explanation of what they need'
      : needLen >= 25
      ? 'Some helpful detail provided'
      : 'Very short or unclear message';

  const sourceRatio =
    lead.source === 'Referral' ? 1 : lead.source === 'Website form' ? 0.8 : 0.4;
  const sourceReason =
    lead.source === 'Referral'
      ? 'Recommended by someone you trust'
      : lead.source === 'Website form'
      ? 'Reached out directly on your website'
      : 'Found through social media';

  const rawBudget = (budgetRatio * weights.budget * 100) / totalWeight;
  const rawUrgency = (urgencyRatio * weights.urgency * 100) / totalWeight;
  const rawClarity = (clarityRatio * weights.clarity * 100) / totalWeight;
  const rawSource = (sourceRatio * weights.source * 100) / totalWeight;

  const normalizedMax = {
    budget: Math.round((weights.budget * 100) / totalWeight),
    urgency: Math.round((weights.urgency * 100) / totalWeight),
    clarity: Math.round((weights.clarity * 100) / totalWeight),
    source: Math.round((weights.source * 100) / totalWeight),
  };

  const ptsBudget = Math.min(normalizedMax.budget, Math.round(rawBudget));
  const ptsUrgency = Math.min(normalizedMax.urgency, Math.round(rawUrgency));
  const ptsClarity = Math.min(normalizedMax.clarity, Math.round(rawClarity));
  const ptsSource = Math.min(normalizedMax.source, Math.round(rawSource));

  const score = Math.min(100, ptsBudget + ptsUrgency + ptsClarity + ptsSource);
  const calculatedStatus = score >= 70 ? 'Hot' : score >= 45 ? 'Warm' : 'Nurture';

  return {
    score,
    calculatedStatus,
    breakdown: [
      {
        key: 'budget',
        label: 'Budget match',
        points: ptsBudget,
        max: normalizedMax.budget,
        reason: budgetReason,
      },
      {
        key: 'urgency',
        label: 'How soon they need help',
        points: ptsUrgency,
        max: normalizedMax.urgency,
        reason: urgencyReason,
      },
      {
        key: 'clarity',
        label: 'How clear the request is',
        points: ptsClarity,
        max: normalizedMax.clarity,
        reason: clarityReason,
      },
      {
        key: 'source',
        label: 'How they found you',
        points: ptsSource,
        max: normalizedMax.source,
        reason: sourceReason,
      },
    ],
  };
}

export default function Demo() {
  const [selectedId, setSelectedId] = useState(SAMPLE_LEADS[0].id);
  const [lead, setLead] = useState(SAMPLE_LEADS[0]);
  const [activePreset, setActivePreset] = useState('balanced');
  const [budgetThreshold, setBudgetThreshold] = useState(PRESETS.balanced.budgetThreshold);
  const [weights, setWeights] = useState(PRESETS.balanced.weights);
  const [showWeights, setShowWeights] = useState(false);
  const [override, setOverride] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Interactive Lead Qualification Demo — AIVEXEL';
  }, []);

  const evaluation = useMemo(
    () => evaluateLead(lead, budgetThreshold, weights),
    [lead, budgetThreshold, weights]
  );

  const status = override || evaluation.calculatedStatus;
  const route =
    status === 'Hot'
      ? 'Priority sales follow-up'
      : status === 'Warm'
      ? 'Standard sales queue'
      : 'Structured nurture sequence';

  const record = useMemo(
    () => ({
      name: lead.name || 'Unnamed contact',
      company: lead.company || 'Unspecified',
      email: lead.email || 'not-provided@example',
      source: lead.source,
      estimated_budget_usd: Number(lead.budget) || 0,
      timeline: lead.urgency,
      need: lead.need,
      scoring_policy: {
        preset: activePreset,
        budget_threshold_usd: budgetThreshold,
        weights,
      },
      score: evaluation.score,
      calculated_status: evaluation.calculatedStatus,
      manual_override: override || null,
      final_status: status,
      suggested_route: route,
      review_required: true,
      created_at: 'Demo record — not persisted',
    }),
    [lead, activePreset, budgetThreshold, weights, evaluation, override, status, route]
  );

  const jsonOutput = useMemo(() => JSON.stringify(record, null, 2), [record]);

  const selectSample = (sample) => {
    setSelectedId(sample.id);
    setLead(sample);
    setOverride('');
  };

  const applyPreset = (key) => {
    const preset = PRESETS[key];
    setActivePreset(key);
    setBudgetThreshold(preset.budgetThreshold);
    setWeights(preset.weights);
  };

  const updateField = (key, value) => {
    setSelectedId('custom');
    setLead((prev) => ({ ...prev, [key]: value }));
  };

  const updateWeight = (key, value) => {
    setActivePreset('custom');
    setWeights((prev) => ({ ...prev, [key]: Number(value) }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(jsonOutput);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonOutput], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (lead.company || 'lead').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `aivexel-lead-${safeName}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSelectedId(SAMPLE_LEADS[0].id);
    setLead(SAMPLE_LEADS[0]);
    setActivePreset('balanced');
    setBudgetThreshold(PRESETS.balanced.budgetThreshold);
    setWeights(PRESETS.balanced.weights);
    setOverride('');
  };

  // Radial gauge geometry
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (evaluation.score / 100) * circumference;
  const arcColor =
    status === 'Hot' ? '#22D3EE' : status === 'Warm' ? '#3B82F6' : '#94A3B8';

  const statusClass =
    status === 'Hot'
      ? 'status-badge--hot'
      : status === 'Warm'
      ? 'status-badge--warm'
      : 'status-badge--nurture';

  return (
    <main id="main-content" className="demo-page">
      <div className="container">
        <div className="demo-hero">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
            <Link to="/">AIVEXEL</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--text-primary)' }}>Lead Qualification Demo</span>
          </nav>

          <h1 className="demo-hero__title">
            Lead sorting made
            <br />
            <span>simple and clear.</span>
          </h1>
          <p className="demo-hero__intro">
            See how new customer enquiries can be automatically scored from 0 to 100 and
            grouped as Hot, Warm, or Nurture—so your team always knows who to reply to first.
          </p>

          <div className="demo-notice" role="note">
            <span>Example demo only</span>
            <span>·</span>
            <span>Nothing is sent or saved</span>
            <span>·</span>
            <span>No AI account needed</span>
          </div>
        </div>

        {/* Sample Lead Chips */}
        <div className="demo-samples" role="group" aria-label="Sample lead presets">
          {SAMPLE_LEADS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className={`sample-chip ${selectedId === sample.id ? 'is-active' : ''}`}
              onClick={() => selectSample(sample)}
            >
              Sample: {sample.label}
            </button>
          ))}
          <button
            type="button"
            className={`sample-chip ${selectedId === 'custom' ? 'is-active' : ''}`}
            onClick={() => selectSample(EMPTY_LEAD)}
          >
            + Custom lead
          </button>
        </div>

        <div className="demo-grid">
          {/* ---------- 01 / INPUT PANEL ---------- */}
          <SpotlightCard as="section" className="demo-panel" aria-labelledby="demo-input-heading">
            <div className="demo-panel__header">
              <div>
                <h2 id="demo-input-heading" style={{ marginTop: 0 }}>Customer enquiry</h2>
              </div>
              <button type="button" className="btn btn--ghost btn--sm" onClick={handleReset}>
                Reset
              </button>
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="lead-name">Name</label>
                <input
                  id="lead-name"
                  value={lead.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Contact name"
                />
              </div>

              <div className="field">
                <label htmlFor="lead-company">Company</label>
                <input
                  id="lead-company"
                  value={lead.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="Organization name"
                />
              </div>

              <div className="field">
                <label htmlFor="lead-email">Email</label>
                <input
                  id="lead-email"
                  type="email"
                  value={lead.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="name@company.example"
                />
              </div>

              <div className="field">
                <label htmlFor="lead-source">Where they came from</label>
                <select
                  id="lead-source"
                  value={lead.source}
                  onChange={(e) => updateField('source', e.target.value)}
                >
                  <option>Website form</option>
                  <option>Referral</option>
                  <option>LinkedIn</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="lead-budget">Estimated budget (USD)</label>
                <input
                  id="lead-budget"
                  type="number"
                  min="0"
                  step="100"
                  value={lead.budget}
                  onChange={(e) => updateField('budget', Number(e.target.value))}
                />
              </div>

              <div className="field">
                <label htmlFor="lead-urgency">When they want to start</label>
                <select
                  id="lead-urgency"
                  value={lead.urgency}
                  onChange={(e) => updateField('urgency', e.target.value)}
                >
                  <option>This month</option>
                  <option>This quarter</option>
                  <option>Exploring</option>
                </select>
              </div>

              <div className="field field--full">
                <label htmlFor="lead-need">What they are asking for</label>
                <textarea
                  id="lead-need"
                  rows="4"
                  value={lead.need}
                  onChange={(e) => updateField('need', e.target.value)}
                  placeholder="Write what the customer needs help with..."
                />
              </div>
            </div>

            {/* Scoring Rules Control */}
            <div className="rule-box">
              <div className="preset-group" role="group" aria-label="Scoring policy presets">
                {Object.entries(PRESETS).map(([key, preset]) => (
                  <button
                    key={key}
                    type="button"
                    className={`preset-btn ${activePreset === key ? 'is-active' : ''}`}
                    onClick={() => applyPreset(key)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="rule-slider-head">
                <label htmlFor="budget-threshold">Your target minimum budget</label>
                <strong>${budgetThreshold.toLocaleString('en-US')}</strong>
              </div>
              <input
                id="budget-threshold"
                className="range-input"
                type="range"
                min="1000"
                max="15000"
                step="500"
                value={budgetThreshold}
                onChange={(e) => {
                  setActivePreset('custom');
                  setBudgetThreshold(Number(e.target.value));
                }}
              />

              <p className="rule-note">
                Points add up to 100: Budget ({weights.budget}) · Timing ({weights.urgency}) ·
                Clarity ({weights.clarity}) · Source ({weights.source})
              </p>

              <button
                type="button"
                className="weights-toggle"
                aria-expanded={showWeights}
                onClick={() => setShowWeights((prev) => !prev)}
              >
                {showWeights ? '− Hide custom point settings' : '+ Adjust how much each item counts'}
              </button>

              {showWeights && (
                <div className="weights-drawer">
                  {[
                    ['budget', 'Budget'],
                    ['urgency', 'Timeline'],
                    ['clarity', 'Need clarity'],
                    ['source', 'Source'],
                  ].map(([key, label]) => (
                    <div className="weight-item" key={key}>
                      <label htmlFor={`weight-${key}`}>
                        {label} <span>{weights[key]}</span>
                      </label>
                      <input
                        id={`weight-${key}`}
                        className="range-input"
                        type="range"
                        min="0"
                        max="60"
                        step="5"
                        value={weights[key]}
                        onChange={(e) => updateWeight(key, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </SpotlightCard>

          {/* ---------- 02 / RESULT PANEL ---------- */}
          <SpotlightCard as="section" className="demo-panel" aria-labelledby="demo-result-heading">
            <div className="demo-panel__header">
              <div>
                <h2 id="demo-result-heading" style={{ marginTop: 0 }}>Suggested priority</h2>
              </div>
              <span key={status} className={`status-badge status-badge--pop ${statusClass}`}>
                {status}
              </span>
            </div>

            <div className="score-hero">
              <div className="score-gauge" role="img" aria-label={`Score ${evaluation.score} out of 100`}>
                <svg className="score-gauge__svg" viewBox="0 0 112 112">
                  <circle className="score-gauge__track" cx="56" cy="56" r={radius} />
                  <circle
                    className="score-gauge__arc"
                    cx="56"
                    cy="56"
                    r={radius}
                    stroke={arcColor}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="score-gauge__value">
                  <span className="score-gauge__num">{evaluation.score}</span>
                  <span className="score-gauge__den">/ 100</span>
                </div>
              </div>

              <div>
                <p className="score-summary__route" style={{ marginTop: 0 }}>{route}</p>
                <p className="score-summary__hint">
                  {override
                    ? `You manually changed this from ${evaluation.calculatedStatus} to ${override}.`
                    : 'Based on the details and rules you chose on the left.'}
                </p>
              </div>
            </div>

            {/* Per-Factor Score Breakdown */}
            <div className="breakdown-list" aria-label="Score breakdown">
              {evaluation.breakdown.map((item) => {
                const pct = item.max > 0 ? Math.min(100, (item.points / item.max) * 100) : 0;
                return (
                  <div key={item.key}>
                    <div className="breakdown-item__top">
                      <span className="breakdown-item__label">{item.label}</span>
                      <span className="breakdown-item__pts">
                        {item.points} / {item.max}
                      </span>
                    </div>
                    <div className="breakdown-bar">
                      <div className="breakdown-bar__fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="breakdown-item__reason">{item.reason}</span>
                  </div>
                );
              })}
            </div>

            <div className="route-rows">
              <div className="route-row">
                <span>Automatic rating</span>
                <strong>{evaluation.calculatedStatus}</strong>
              </div>
              <div className="route-row">
                <span>Human check before replying</span>
                <strong>Always on</strong>
              </div>
            </div>

            <div className="field">
              <label htmlFor="manual-override">Change priority manually</label>
              <select
                id="manual-override"
                value={override}
                onChange={(e) => setOverride(e.target.value)}
              >
                <option value="">Keep automatic rating ({evaluation.calculatedStatus})</option>
                <option value="Hot">Hot</option>
                <option value="Warm">Warm</option>
                <option value="Nurture">Nurture</option>
              </select>
            </div>

            {/* Execution Decision Trace */}
            <div className="trace-box" aria-label="Step-by-step summary">
              <div className="trace-box__title">Why it got this result</div>
              <div className="trace-step">
                <span className="trace-step__tag">[01]</span>
                <span>Received enquiry from {lead.source}.</span>
              </div>
              <div className="trace-step">
                <span className="trace-step__tag">[02]</span>
                <span>
                  Checked against ${budgetThreshold.toLocaleString('en-US')} target budget → gave {evaluation.score} out of 100 points.
                </span>
              </div>
              <div className="trace-step">
                <span className="trace-step__tag">[03]</span>
                <span>
                  {override
                    ? `You changed the label from ${evaluation.calculatedStatus} to ${override}.`
                    : `Placed in "${evaluation.calculatedStatus}" based on the total score.`}
                </span>
              </div>
              <div className="trace-step">
                <span className="trace-step__tag">[04]</span>
                <span>Ready for your team to review before taking action: {route}.</span>
              </div>
            </div>

            {/* CRM-ready JSON record */}
            <div className="json-box">
              <div className="json-box__head">
                <strong>Ready-to-send data (for CRM tools)</strong>
                <span>JSON</span>
              </div>
              <pre>{jsonOutput}</pre>
            </div>

            <div className="demo-actions">
              <button type="button" className="btn btn--primary btn--full" onClick={handleCopy}>
                {copied ? 'Copied ✓' : 'Copy data'}
              </button>
              <button type="button" className="btn btn--accent btn--full" onClick={handleDownload}>
                Download file ↓
              </button>
            </div>

            <button type="button" className="btn btn--ghost btn--full" onClick={handleReset}>
              Start over
            </button>

            <p className="demo-disclaimer">
              This is a safe interactive example. No email, CRM, or external service is
              connected. Nothing you type leaves your browser.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </main>
  );
}
