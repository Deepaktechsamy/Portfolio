/**
 * Posts a lead to the Google Apps Script endpoint, which appends it to the
 * Sheet and emails the notification. See apps-script/Code.gs.
 *
 * Configured via environment variables (set them in .env.local for local dev
 * and in Vercel → Settings → Environment Variables for production):
 *   VITE_LEAD_ENDPOINT  the Apps Script web app /exec URL
 *   VITE_LEAD_TOKEN     must match SHARED_TOKEN in Code.gs
 */
const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT
const TOKEN = import.meta.env.VITE_LEAD_TOKEN

/** True once the endpoint is configured; until then the form falls back to mailto. */
export const isLeadEndpointConfigured = Boolean(ENDPOINT)

export async function submitLead(values, { timeoutMs = 15000 } = {}) {
  if (!ENDPOINT) throw new Error('Lead endpoint is not configured.')

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      /*
       * text/plain keeps this a CORS "simple request", so the browser skips
       * the OPTIONS preflight — which Apps Script does not answer. The script
       * parses the body as JSON regardless of the declared content type.
       */
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...values, token: TOKEN, source: window.location.href }),
      redirect: 'follow', // Apps Script 302s to googleusercontent.com
      signal: controller.signal,
    })

    if (!response.ok) throw new Error(`The server returned an error (${response.status}).`)

    const result = await response.json()
    if (!result?.ok) throw new Error(result?.error || 'The server rejected the enquiry.')

    return result
  } catch (err) {
    // Turn browser-level failures into something a visitor can act on.
    if (err.name === 'AbortError') throw new Error('The request timed out.')
    if (err.name === 'TypeError') throw new Error("Couldn't reach the server.")
    throw err
  } finally {
    clearTimeout(timer)
  }
}

/** Fallback used when the endpoint is unset or unreachable. */
export function buildMailtoHref(values, to) {
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.phone && `Phone: ${values.phone}`,
    values.company && `Company: ${values.company}`,
    `Service: ${values.service}`,
    `Budget: ${values.budget}`,
    '',
    values.message,
  ]
    .filter(Boolean)
    .join('\n')

  return `mailto:${to}?subject=${encodeURIComponent(
    `Project enquiry — ${values.service}`
  )}&body=${encodeURIComponent(body)}`
}
