import React, { useRef, useState } from 'react';
import { INDUSTRIES, SERVICES } from '../data/services';
import { isEnquiryBackendConfigured, submitEnquiry } from '../lib/enquiryService';

const COUNTRY_SUGGESTIONS = [
  'Australia',
  'Brazil',
  'Canada',
  'France',
  'Germany',
  'India',
  'Ireland',
  'Japan',
  'Netherlands',
  'New Zealand',
  'Singapore',
  'South Africa',
  'Spain',
  'Sweden',
  'Switzerland',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
];

const CONTACT_METHODS = ['Email', 'Video call', 'Messaging'];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  company: '',
  country: '',
  industry: '',
  service: '',
  description: '',
  preferredContactMethod: 'Email',
  privacyConsent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(name, value) {
  switch (name) {
    case 'fullName':
      if (!value.trim()) return 'Please enter your full name.';
      if (value.trim().length < 2) return 'Full name should be at least 2 characters.';
      return '';
    case 'email':
      if (!value.trim()) return 'Please enter your business email address.';
      if (!EMAIL_PATTERN.test(value.trim())) return 'Please enter a valid email address.';
      return '';
    case 'company':
      if (!value.trim()) return 'Please enter your company or organization name.';
      if (value.trim().length < 2) return 'Company name should be at least 2 characters.';
      return '';
    case 'country':
      if (!value.trim()) return 'Please enter or select your country.';
      return '';
    case 'industry':
      if (!value) return 'Please choose an industry.';
      return '';
    case 'service':
      if (!value) return 'Please select a service of interest.';
      return '';
    case 'description':
      if (!value.trim()) return 'Please describe your project requirements.';
      if (value.trim().length < 20)
        return `Please share a little more detail (at least 20 characters; currently ${value.trim().length}).`;
      return '';
    case 'preferredContactMethod':
      if (!value) return 'Please choose your preferred contact method.';
      return '';
    case 'privacyConsent':
      if (!value) return 'Please confirm privacy consent before continuing.';
      return '';
    default:
      return '';
  }
}

function validateAll(form) {
  const nextErrors = {};
  Object.keys(INITIAL_FORM).forEach((key) => {
    const err = validateField(key, form[key]);
    if (err) nextErrors[key] = err;
  });
  return nextErrors;
}

export default function ContactForm({ idPrefix = 'enquiry' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);

  const backendConfigured = isEnquiryBackendConfigured();

  const fieldId = (name) => `${idPrefix}-${name}`;
  const errorId = (name) => `${idPrefix}-${name}-error`;

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setForm((prev) => ({ ...prev, [name]: nextValue }));
    setSubmitError('');

    if (touched[name]) {
      const msg = validateField(name, nextValue);
      setErrors((prev) => {
        if (!msg) {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        }
        return { ...prev, [name]: msg };
      });
    }
  };

  const handleBlur = (e) => {
    const { name, type, value, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const msg = validateField(name, fieldValue);
    setErrors((prev) => {
      if (!msg) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: msg };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const allTouched = Object.keys(INITIAL_FORM).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const validationErrors = validateAll(form);
    setErrors(validationErrors);

    const firstInvalidKey = Object.keys(validationErrors)[0];
    if (firstInvalidKey) {
      const el = formRef.current?.querySelector(`[name="${firstInvalidKey}"]`);
      el?.focus();
      return;
    }

    setSubmitting(true);
    const response = await submitEnquiry(form);
    setSubmitting(false);

    if (!response.ok) {
      setSubmitError(response.error || 'Could not process your enquiry. Please try again.');
      return;
    }

    setResult(response);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setTouched({});
    setErrors({});
    setSubmitError('');
    setResult(null);
    setCopied(false);
  };

  const handleCopyJson = async () => {
    if (!result) return;
    try {
      const text = JSON.stringify(
        { referenceId: result.referenceId, mode: result.mode, ...result.payload },
        null,
        2
      );
      await navigator.clipboard?.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (result) {
    const isDev = result.mode === 'development';
    const { payload } = result;

    return (
      <div className="enquiry-panel" role="status" aria-live="polite">
        <div className="enquiry-success">
          <div className="enquiry-success__head">
            <span className="ed-kicker ed-kicker--accent" style={{ marginBottom: 8 }}>
              {isDev ? 'Development mode — not transmitted' : 'Enquiry received'}
            </span>
            <h3>
              {isDev ? 'Enquiry validated and prepared locally' : 'Thank you for reaching out'}
            </h3>
            <p>{result.message}</p>
          </div>

          {isDev && (
            <div className="enquiry-dev-notice" role="note">
              Configure <code>VITE_ENQUIRY_ENDPOINT</code> with your backend API URL to enable
              live submissions. No API keys or credentials belong in frontend code.
            </div>
          )}

          <dl className="enquiry-summary">
            <div>
              <dt>Reference ID</dt>
              <dd>{result.referenceId}</dd>
            </div>
            <div>
              <dt>Full name</dt>
              <dd>{payload.fullName}</dd>
            </div>
            <div>
              <dt>Business email</dt>
              <dd>{payload.email}</dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{payload.company}</dd>
            </div>
            <div>
              <dt>Country</dt>
              <dd>{payload.country}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{payload.industry}</dd>
            </div>
            <div>
              <dt>Service of interest</dt>
              <dd>{payload.service}</dd>
            </div>
            <div>
              <dt>Preferred contact</dt>
              <dd>{payload.preferredContactMethod}</dd>
            </div>
            <div className="enquiry-summary__full">
              <dt>Project requirements</dt>
              <dd>{payload.description}</dd>
            </div>
          </dl>

          <div className="enquiry-success__actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={handleCopyJson}>
              {copied ? 'Copied summary ✓' : 'Copy JSON summary'}
            </button>
            <button type="button" className="btn btn--ghost btn--sm" onClick={handleReset}>
              Start another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form
      ref={formRef}
      className="enquiry-panel"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Project enquiry form"
    >
      {!backendConfigured && (
        <div className="enquiry-dev-notice" role="note">
          <strong>Development mode:</strong> No backend endpoint is connected yet. Submitting
          validates your details and prepares a local summary without transmitting data
          externally.
        </div>
      )}

      {submitError && (
        <div className="enquiry-alert" role="alert">
          {submitError}
        </div>
      )}

      {errorCount > 0 && Object.keys(touched).length === Object.keys(INITIAL_FORM).length && (
        <div className="enquiry-alert" role="alert">
          Please review the {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'}{' '}
          below before submitting.
        </div>
      )}

      <div className="form-grid">
        <div className={`field ${errors.fullName ? 'has-error' : ''}`}>
          <label htmlFor={fieldId('fullName')}>
            Full name <span className="field-req" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('fullName')}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? errorId('fullName') : undefined}
            value={form.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <span className="field-error" id={errorId('fullName')} role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className={`field ${errors.email ? 'has-error' : ''}`}>
          <label htmlFor={fieldId('email')}>
            Business email <span className="field-req" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId('email') : undefined}
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="name@company.com"
          />
          {errors.email && (
            <span className="field-error" id={errorId('email')} role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className={`field ${errors.company ? 'has-error' : ''}`}>
          <label htmlFor={fieldId('company')}>
            Company name <span className="field-req" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('company')}
            name="company"
            type="text"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? errorId('company') : undefined}
            value={form.company}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Organization or company"
          />
          {errors.company && (
            <span className="field-error" id={errorId('company')} role="alert">
              {errors.company}
            </span>
          )}
        </div>

        <div className={`field ${errors.country ? 'has-error' : ''}`}>
          <label htmlFor={fieldId('country')}>
            Country <span className="field-req" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('country')}
            name="country"
            type="text"
            autoComplete="country-name"
            list={`${idPrefix}-countries`}
            required
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? errorId('country') : undefined}
            value={form.country}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Select or type country"
          />
          <datalist id={`${idPrefix}-countries`}>
            {COUNTRY_SUGGESTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          {errors.country && (
            <span className="field-error" id={errorId('country')} role="alert">
              {errors.country}
            </span>
          )}
        </div>

        <div className={`field ${errors.industry ? 'has-error' : ''}`}>
          <label htmlFor={fieldId('industry')}>
            Industry <span className="field-req" aria-hidden="true">*</span>
          </label>
          <select
            id={fieldId('industry')}
            name="industry"
            required
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? errorId('industry') : undefined}
            value={form.industry}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select an industry</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind.slug} value={ind.name}>
                {ind.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
          {errors.industry && (
            <span className="field-error" id={errorId('industry')} role="alert">
              {errors.industry}
            </span>
          )}
        </div>

        <div className={`field ${errors.service ? 'has-error' : ''}`}>
          <label htmlFor={fieldId('service')}>
            Service of interest <span className="field-req" aria-hidden="true">*</span>
          </label>
          <select
            id={fieldId('service')}
            name="service"
            required
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? errorId('service') : undefined}
            value={form.service}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select a service</option>
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Multiple Services / Not Sure Yet">
              Multiple Services / Not Sure Yet
            </option>
          </select>
          {errors.service && (
            <span className="field-error" id={errorId('service')} role="alert">
              {errors.service}
            </span>
          )}
        </div>

        <div className={`field field--full ${errors.description ? 'has-error' : ''}`}>
          <div className="field-label-row">
            <label htmlFor={fieldId('description')}>
              Project requirements and description{' '}
              <span className="field-req" aria-hidden="true">*</span>
            </label>
            <span className="field-count" aria-hidden="true">
              {form.description.trim().length} chars
            </span>
          </div>
          <textarea
            id={fieldId('description')}
            name="description"
            required
            rows="5"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? errorId('description') : undefined}
            value={form.description}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Outline the workflow or challenge, existing tools involved, and the outcome you want to achieve..."
          />
          {errors.description && (
            <span className="field-error" id={errorId('description')} role="alert">
              {errors.description}
            </span>
          )}
        </div>

        <fieldset
          className={`field field--full field-fieldset ${
            errors.preferredContactMethod ? 'has-error' : ''
          }`}
        >
          <legend>
            Preferred contact method <span className="field-req" aria-hidden="true">*</span>
          </legend>
          <div className="radio-row">
            {CONTACT_METHODS.map((method) => {
              const id = `${idPrefix}-method-${method.toLowerCase().replace(/\s+/g, '-')}`;
              const active = form.preferredContactMethod === method;
              return (
                <label
                  key={method}
                  htmlFor={id}
                  className={`radio-option ${active ? 'is-selected' : ''}`}
                >
                  <input
                    id={id}
                    type="radio"
                    name="preferredContactMethod"
                    value={method}
                    checked={active}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <span>{method}</span>
                </label>
              );
            })}
          </div>
          {errors.preferredContactMethod && (
            <span className="field-error" role="alert">
              {errors.preferredContactMethod}
            </span>
          )}
        </fieldset>

        <div className={`field field--full ${errors.privacyConsent ? 'has-error' : ''}`}>
          <label className="consent-check" htmlFor={fieldId('privacyConsent')}>
            <input
              id={fieldId('privacyConsent')}
              name="privacyConsent"
              type="checkbox"
              required
              checked={form.privacyConsent}
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={errors.privacyConsent ? errorId('privacyConsent') : undefined}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <span>
              I agree that AIVEXEL may review the information provided in this form solely to
              respond to my project enquiry. I understand that in development mode no data is
              transmitted externally.
            </span>
          </label>
          {errors.privacyConsent && (
            <span className="field-error" id={errorId('privacyConsent')} role="alert">
              {errors.privacyConsent}
            </span>
          )}
        </div>
      </div>

      <div className="form-footer">
        <button className="btn btn--primary btn--full" type="submit" disabled={submitting}>
          {submitting
            ? 'Preparing enquiry…'
            : backendConfigured
            ? 'Submit enquiry'
            : 'Validate & prepare enquiry'}
          {!submitting && <span className="btn__arrow">↗</span>}
        </button>
        <p className="form-disclaimer">
          {backendConfigured
            ? 'Your details are submitted securely to the configured AIVEXEL endpoint.'
            : 'Development mode: inputs remain inside this browser session until VITE_ENQUIRY_ENDPOINT is configured.'}
        </p>
      </div>
    </form>
  );
}
