/**
 * Backend-ready enquiry submission service for AIVEXEL.
 *
 * Security rule:
 * - Never place API keys, tokens, or secrets in frontend environment variables.
 * - Configure only a public server endpoint URL via `VITE_ENQUIRY_ENDPOINT`
 *   (e.g., an HTTPS API route behind your own backend, CORS, and rate limiting).
 */

const ENQUIRY_ENDPOINT = (import.meta.env?.VITE_ENQUIRY_ENDPOINT || '').trim();
const REQUEST_TIMEOUT_MS = 12000;

export function isEnquiryBackendConfigured() {
  return ENQUIRY_ENDPOINT.length > 0;
}

function buildReferenceId() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `AX-${stamp}-${rand}`;
}

export function normalizeEnquiryPayload(rawForm) {
  return {
    brand: 'AIVEXEL',
    fullName: rawForm.fullName.trim(),
    email: rawForm.email.trim().toLowerCase(),
    company: rawForm.company.trim(),
    country: rawForm.country.trim(),
    industry: rawForm.industry,
    service: rawForm.service,
    description: rawForm.description.trim(),
    preferredContactMethod: rawForm.preferredContactMethod,
    privacyConsent: Boolean(rawForm.privacyConsent),
    submittedAt: new Date().toISOString(),
  };
}

/**
 * Submits an enquiry payload.
 * - If `VITE_ENQUIRY_ENDPOINT` is unset, returns an explicit development-mode
 *   result so the UI never pretends data was transmitted externally.
 * - If configured, posts JSON to the backend endpoint with timeout handling.
 */
export async function submitEnquiry(rawForm) {
  const payload = normalizeEnquiryPayload(rawForm);
  const referenceId = buildReferenceId();

  if (!isEnquiryBackendConfigured()) {
    // Brief calm delay for realistic accessible submission state feedback
    await new Promise((resolve) => window.setTimeout(resolve, 260));
    return {
      ok: true,
      mode: 'development',
      referenceId,
      payload,
      message:
        'Development mode: no submission endpoint is configured yet, so this enquiry was validated locally and was not sent externally.',
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ ...payload, referenceId }),
      signal: controller.signal,
    });

    if (!response.ok) {
      let serverMessage = 'We could not submit your enquiry right now. Please try again.';
      try {
        const body = await response.json();
        if (body && typeof body.message === 'string' && body.message.trim()) {
          serverMessage = body.message.trim();
        }
      } catch {
        // Ignore non-JSON error responses
      }
      return { ok: false, mode: 'live', error: serverMessage };
    }

    let finalRef = referenceId;
    try {
      const data = await response.json();
      if (data && typeof data.referenceId === 'string' && data.referenceId.trim()) {
        finalRef = data.referenceId.trim();
      }
    } catch {
      // Response body is optional on 200/201/204
    }

    return {
      ok: true,
      mode: 'live',
      referenceId: finalRef,
      payload,
      message: 'Your project enquiry has been received.',
    };
  } catch (err) {
    const isAbort = err && err.name === 'AbortError';
    return {
      ok: false,
      mode: 'live',
      error: isAbort
        ? 'The request timed out before receiving confirmation. Please check your connection and try again.'
        : 'Unable to reach the submission service. Please try again shortly.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
